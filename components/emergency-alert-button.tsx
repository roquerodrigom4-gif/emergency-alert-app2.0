"use client"

import { useState, useRef, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { AlertCircle, Bell, MapPin, Users, Phone, Shield, Info } from "lucide-react"
import { calculateDistance, formatDistance } from "@/lib/utils/geolocation"
import EmergencyContactsDialog from "./emergency-contacts-dialog"
import EmergencyHotlinesDialog from "./emergency-hotlines-dialog"
import SafetyTipsDialog from "./safety-tips-dialog"
import PwdAssistanceDialog from "./pwd-assistance-dialog"
import Image from "next/image"

interface EmergencyAlert {
  id: string
  user_id: string
  latitude: number
  longitude: number
  is_active: boolean
  created_at: string
  updated_at: string
}

interface AlertWithDistance extends EmergencyAlert {
  distance?: number
}

interface EmergencyContact {
  id: string
  contact_name: string
  contact_phone: string
  contact_email?: string
}

const NEARBY_RADIUS_KM = 0.305 // 1000 feet

export default function EmergencyAlertButton() {
  const [isActive, setIsActive] = useState(false)
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null)
  const [userId] = useState(() => {
    if (typeof window !== "undefined") {
      let storedUserId = localStorage.getItem("emergency_app_user_id")
      const isFirstTime = !storedUserId

      if (!storedUserId) {
        storedUserId = `user_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`
        localStorage.setItem("emergency_app_user_id", storedUserId)
      }

      if (isFirstTime) {
        setTimeout(() => {
          alert(
            `Welcome to Emergency Alert! 👋\n\n` +
              `✓ You've been assigned a unique User ID\n` +
              `✓ Your emergency contacts will be saved\n` +
              `✓ Your ID: ${storedUserId.slice(0, 15)}...\n\n` +
              `This ID is stored on your device and persists across sessions.`,
          )
        }, 1000)
      }

      return storedUserId
    }
    return `user_${Math.random().toString(36).substr(2, 9)}`
  })
  const [nearbyAlerts, setNearbyAlerts] = useState<AlertWithDistance[]>([])
  const [error, setError] = useState<string | null>(null)
  const [showContactsDialog, setShowContactsDialog] = useState(false)
  const [showHotlinesDialog, setShowHotlinesDialog] = useState(false)
  const [showSafetyTipsDialog, setShowSafetyTipsDialog] = useState(false)
  const [showPwdAssistanceDialog, setShowPwdAssistanceDialog] = useState(false)
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>("default")
  const [hasShownNotification, setHasShownNotification] = useState<Set<string>>(new Set())

  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorsRef = useRef<OscillatorNode[]>([])
  const gainsRef = useRef<GainNode[]>([])
  const sweepIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const watchIdRef = useRef<number | null>(null)
  const currentAlertIdRef = useRef<string | null>(null)

  const supabase = createClient()

  useEffect(() => {
    if ("Notification" in window) {
      setNotificationPermission(Notification.permission)
      if (Notification.permission === "default") {
        Notification.requestPermission().then((permission) => {
          setNotificationPermission(permission)
        })
      }
    }
  }, [])

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported")
      return
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
        setError(null)

        if (isActive && currentAlertIdRef.current) {
          supabase
            .from("emergency_alerts")
            .update({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              updated_at: new Date().toISOString(),
            })
            .eq("id", currentAlertIdRef.current)
            .then(({ error }) => {
              if (error) {
                console.error("Error updating location:", error)
              }
            })
        }
      },
      (err) => {
        setError(err.message)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    )

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current)
      }
    }
  }, [isActive, supabase])

  useEffect(() => {
    const fetchAlerts = async () => {
      const { data, error } = await supabase.from("emergency_alerts").select("*").eq("is_active", true)

      if (error) {
        console.error("Error fetching alerts:", error)
      } else if (data && location) {
        const alertsWithDistance: AlertWithDistance[] = data.map((alert) => ({
          ...alert,
          distance: calculateDistance(location.latitude, location.longitude, alert.latitude, alert.longitude),
        }))

        alertsWithDistance.sort((a, b) => (a.distance || 0) - (b.distance || 0))

        alertsWithDistance.forEach((alert) => {
          if (
            alert.user_id !== userId &&
            alert.distance !== undefined &&
            alert.distance <= NEARBY_RADIUS_KM &&
            !hasShownNotification.has(alert.id) &&
            notificationPermission === "granted"
          ) {
            new Notification("Emergency Alert Nearby!", {
              body: `Emergency ${formatDistance(alert.distance)} away`,
              icon: "/icon.png",
              tag: alert.id,
              requireInteraction: true,
            })
            setHasShownNotification((prev) => new Set(prev).add(alert.id))
          }
        })

        setNearbyAlerts(alertsWithDistance)
      }
    }

    fetchAlerts()

    const channel = supabase
      .channel("emergency_alerts")
      .on("postgres_changes", { event: "*", schema: "public", table: "emergency_alerts" }, () => {
        fetchAlerts()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, location, userId, notificationPermission, hasShownNotification])

  const startAlarm = async () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      }

      const ctx = audioContextRef.current
      const now = ctx.currentTime

      const osc1 = ctx.createOscillator()
      const gain1 = ctx.createGain()
      osc1.connect(gain1)
      gain1.connect(ctx.destination)
      osc1.type = "sawtooth"
      osc1.frequency.setValueAtTime(250, now)
      gain1.gain.setValueAtTime(0.5, now)

      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.connect(gain2)
      gain2.connect(ctx.destination)
      osc2.type = "sawtooth"
      osc2.frequency.setValueAtTime(400, now)
      gain2.gain.setValueAtTime(0.45, now)

      const sweepDuration = 2.0
      let sweepStartTime = now
      const sweepInterval = setInterval(() => {
        const timeSinceStart = audioContextRef.current!.currentTime - sweepStartTime
        if (timeSinceStart > sweepDuration) {
          osc1.frequency.setValueAtTime(250, audioContextRef.current!.currentTime)
          osc1.frequency.exponentialRampToValueAtTime(550, audioContextRef.current!.currentTime + sweepDuration * 0.5)
          osc1.frequency.exponentialRampToValueAtTime(250, audioContextRef.current!.currentTime + sweepDuration)

          osc2.frequency.setValueAtTime(400, audioContextRef.current!.currentTime)
          osc2.frequency.exponentialRampToValueAtTime(800, audioContextRef.current!.currentTime + sweepDuration * 0.5)
          osc2.frequency.exponentialRampToValueAtTime(400, audioContextRef.current!.currentTime + sweepDuration)

          sweepStartTime = audioContextRef.current!.currentTime
        }
      }, sweepDuration * 1000)

      osc1.start(now)
      osc2.start(now)

      oscillatorsRef.current = [osc1, osc2]
      gainsRef.current = [gain1, gain2]
      sweepIntervalRef.current = sweepInterval
    } catch (error) {
      console.error("Alarm playback error:", error)
    }
  }

  const stopAlarm = () => {
    oscillatorsRef.current.forEach((osc) => osc.stop())
    oscillatorsRef.current = []
    gainsRef.current = []
    if (sweepIntervalRef.current) {
      clearInterval(sweepIntervalRef.current)
      sweepIntervalRef.current = null
    }
  }

  const notifyEmergencyContacts = async () => {
    if (!location) return

    const { data: contacts, error } = await supabase.from("emergency_contacts").select("*").eq("user_id", userId)

    if (error) {
      console.error("Error fetching emergency contacts:", error)
      alert("Could not load emergency contacts. Check your internet connection.")
      return
    }

    if (contacts && contacts.length > 0) {
      const message = `EMERGENCY ALERT! I need help at: https://www.google.com/maps?q=${location.latitude},${location.longitude}`

      let notificationsSent = 0

      for (const contact of contacts) {
        try {
          // Try sending SMS notification
          const smsUri = `sms:${contact.contact_phone}?body=${encodeURIComponent(message)}`
          window.open(smsUri, "_blank")

          notificationsSent++
        } catch (err) {
          console.error(`Failed to notify ${contact.contact_name}:`, err)
        }
      }

      if (notificationsSent > 0) {
        alert(
          `🚨 Emergency Alert Activated!\n\n` +
            `✓ Alarm siren started\n` +
            `✓ ${notificationsSent} contact(s) will be notified\n` +
            `✓ Location shared: ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}\n\n` +
            `Your SMS app may open to send messages.`,
        )
      } else {
        alert("⚠️ Could not send notifications, but alarm is active!")
      }
    } else {
      alert(
        `🚨 Emergency Alert Activated!\n\n` +
          `✓ Alarm siren started\n` +
          `⚠️ No emergency contacts added yet\n\n` +
          `Add contacts to receive automatic notifications.`,
      )
    }
  }

  const handleEmergencyToggle = async () => {
    if (!location) {
      setError("Location not available. Please enable location services.")
      return
    }

    if (isActive) {
      stopAlarm()

      if (currentAlertIdRef.current) {
        await supabase.from("emergency_alerts").update({ is_active: false }).eq("id", currentAlertIdRef.current)
        currentAlertIdRef.current = null
      }

      setIsActive(false)
    } else {
      startAlarm()
      setIsActive(true)

      await notifyEmergencyContacts()

      // Store alert in database for nearby users
      try {
        const { data, error } = await supabase
          .from("emergency_alerts")
          .insert({
            user_id: userId,
            latitude: location.latitude,
            longitude: location.longitude,
            is_active: true,
          })
          .select()
          .single()

        if (error) {
          console.error("Error creating alert:", error)
        } else if (data) {
          currentAlertIdRef.current = data.id
        }
      } catch (err) {
        // Alarm still works in offline mode
        console.log("Offline mode active")
      }

      setError(null)
    }
  }

  return (
    <>
      <div className="w-full max-w-md">
        <div className="bg-gradient-to-b from-red-900/40 via-purple-900/40 to-blue-900/40 rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-red-600">
          <div className="flex justify-between items-start mb-6 gap-4">
            <div className="flex-shrink-0">
              <Image
                src="/rizal-logo.png"
                alt="Bayan ng Rizal, Nueva Ecija"
                width={80}
                height={80}
                className="rounded-full border-3 border-green-600 shadow-lg bg-white p-1"
                priority
              />
            </div>
            <div className="flex-shrink-0">
              <Image
                src="/college-logo.jpg"
                alt="Asia Pacific College of Business and Arts"
                width={80}
                height={80}
                className="rounded-full border-3 border-yellow-500 shadow-lg"
                priority
              />
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="inline-block bg-red-600 px-6 py-2 rounded-full mb-4">
              <span className="text-white font-bold text-sm tracking-widest">EMERGENCY ALERT</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-red-500 mb-2">Emergency Alert</h1>
            <p className="text-gray-300 text-sm md:text-base">Sound alarm and share your location with others</p>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-center">
              <div className={`w-4 h-4 rounded-full mr-3 ${isActive ? "bg-red-500 animate-pulse" : "bg-gray-600"}`} />
              <span className="text-sm font-semibold text-gray-300">
                {isActive ? "EMERGENCY ACTIVE" : location ? "Ready" : "Getting Location..."}
              </span>
            </div>
          </div>

          <button
            onClick={handleEmergencyToggle}
            disabled={!location}
            className={`w-full py-6 md:py-8 rounded-2xl font-black text-xl md:text-2xl transition-all duration-200 transform ${
              isActive
                ? "bg-red-600 text-white scale-95 shadow-lg shadow-red-600"
                : location
                  ? "bg-gradient-to-b from-red-500 to-red-700 text-white hover:from-red-600 hover:to-red-800 active:scale-95 shadow-xl hover:shadow-2xl hover:shadow-red-600"
                  : "bg-gray-700 text-gray-400 cursor-not-allowed"
            }`}
          >
            <span className="text-3xl md:text-4xl mr-3">🚨</span>
            {isActive ? "STOP EMERGENCY" : "ACTIVATE EMERGENCY"}
          </button>

          <button
            onClick={() => setShowHotlinesDialog(true)}
            className="w-full py-4 rounded-xl bg-red-700 hover:bg-red-600 text-white font-bold text-base transition-colors flex items-center justify-center gap-2 mb-3 mt-4 border-2 border-red-500 shadow-lg"
          >
            <Phone className="w-5 h-5" />
            Call Emergency Hotlines
          </button>

          <button
            onClick={() => setShowContactsDialog(true)}
            className="w-full py-3 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 mb-3 bg-purple-800/60 hover:bg-purple-700/80 text-white border border-purple-600/50"
          >
            <Users className="w-4 h-4" />
            Emergency Contacts
          </button>

          <button
            onClick={() => setShowSafetyTipsDialog(true)}
            className="w-full py-3 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 mb-3 bg-blue-700/70 hover:bg-blue-600/80 text-white border border-blue-500/50"
          >
            <Info className="w-4 h-4" />
            Safety Tips
          </button>

          <button
            onClick={() => setShowPwdAssistanceDialog(true)}
            className="w-full py-3 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 mb-6 bg-purple-700/70 hover:bg-purple-600/80 text-white border border-purple-500/50"
          >
            <Shield className="w-4 h-4" />
            PWD Assistance
          </button>

          {location && (
            <div className="mt-6 p-4 bg-gray-800 rounded-lg border-2 border-yellow-600">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-yellow-500" />
                <div className="text-sm font-bold text-yellow-500">Your Live Location</div>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-300 font-mono">Lat: {location.latitude.toFixed(6)}</p>
                <p className="text-xs text-gray-300 font-mono">Lng: {location.longitude.toFixed(6)}</p>
              </div>
              <a
                href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-400 hover:text-blue-300 underline mt-2 inline-block"
              >
                View on Maps
              </a>
            </div>
          )}

          {error && (
            <div className="mt-6 p-4 bg-red-950 rounded-lg border-2 border-red-700">
              <div className="flex items-start gap-2 text-red-300">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p className="text-sm">{error}</p>
              </div>
            </div>
          )}

          {nearbyAlerts.length > 0 && (
            <div className="mt-6 p-4 bg-orange-950 rounded-lg border-2 border-orange-600 animate-pulse">
              <div className="flex items-center gap-2 mb-3">
                <Bell className="w-5 h-5 text-orange-400" />
                <div className="text-sm font-bold text-orange-400">Nearby Emergencies ({nearbyAlerts.length})</div>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {nearbyAlerts.map((alert) => (
                  <div key={alert.id} className="bg-orange-900 rounded p-3 border border-orange-700">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="w-3 h-3 text-orange-300" />
                          <span className="text-sm font-bold text-orange-200">
                            {alert.distance !== undefined ? formatDistance(alert.distance) : "Unknown distance"}
                          </span>
                        </div>
                        <div className="text-xs text-orange-300 font-mono">
                          {alert.latitude.toFixed(4)}, {alert.longitude.toFixed(4)}
                        </div>
                        <div className="text-xs text-orange-400 mt-1">
                          {new Date(alert.updated_at || alert.created_at).toLocaleTimeString()}
                        </div>
                      </div>
                      <a
                        href={`https://www.google.com/maps?q=${alert.latitude},${alert.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-400 hover:text-blue-300 underline whitespace-nowrap"
                      >
                        Navigate
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <EmergencyContactsDialog
        userId={userId}
        isOpen={showContactsDialog}
        onClose={() => setShowContactsDialog(false)}
      />
      <EmergencyHotlinesDialog isOpen={showHotlinesDialog} onClose={() => setShowHotlinesDialog(false)} />
      <SafetyTipsDialog isOpen={showSafetyTipsDialog} onClose={() => setShowSafetyTipsDialog(false)} />
      <PwdAssistanceDialog isOpen={showPwdAssistanceDialog} onClose={() => setShowPwdAssistanceDialog(false)} />
    </>
  )
}

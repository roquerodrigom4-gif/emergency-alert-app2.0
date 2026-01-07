"use client"

import { useState } from "react"
import { Home, Droplet, Flame, Mountain, ShieldAlert, ChevronDown, ChevronUp, Info } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"

interface SafetyTipsDialogProps {
  isOpen: boolean
  onClose: () => void
}

export default function SafetyTipsDialog({ isOpen, onClose }: SafetyTipsDialogProps) {
  const [expandedSection, setExpandedSection] = useState<number | null>(0)

  const emergencySections = [
    {
      id: 0,
      icon: Home,
      title: "1. Earthquake",
      color: "from-yellow-500/20 to-orange-500/20",
      borderColor: "border-yellow-500/30",
      iconColor: "text-yellow-400",
      content: {
        title: "Using Me-App During an Earthquake:",
        tips: [
          "Drop, Cover, and Hold On first - your safety is the priority",
          "After the shaking stops and you are safe, activate the Me-App emergency alert",
          "The app will share your location with nearby users and emergency contacts",
          "Use Call Emergency Hotlines to reach disaster response teams if trapped or injured",
          "Check Nearby Emergencies to see if others need help in your area",
        ],
        warning: {
          type: "Remember:",
          text: "Stay away from windows, heavy furniture, and outdoor structures. Move to open spaces when safe.",
          color: "bg-yellow-900/40 border-yellow-600/60 text-yellow-100",
        },
      },
    },
    {
      id: 1,
      icon: Droplet,
      title: "2. Flood",
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30",
      iconColor: "text-blue-400",
      content: {
        title: "Using Me-App During a Flood:",
        tips: [
          "Activate emergency alert immediately when water starts rising",
          "Move to higher ground while keeping your phone accessible",
          "Your location will be continuously updated for rescue teams",
          "Call emergency hotlines (MDRRMO/CDRRMO) for evacuation assistance",
          "Alert emergency contacts to inform them of your situation",
          "Monitor Nearby Emergencies to coordinate with others seeking help",
        ],
        warning: {
          type: "Never:",
          text: "Walk or drive through flood waters. Just 6 inches of moving water can knock you down.",
          color: "bg-blue-900/40 border-blue-600/60 text-blue-100",
        },
      },
    },
    {
      id: 2,
      icon: Flame,
      title: "3. Fire",
      color: "from-red-500/20 to-orange-500/20",
      borderColor: "border-red-500/30",
      iconColor: "text-red-400",
      content: {
        title: "Using Me-App During a Fire:",
        tips: [
          "Evacuate immediately - do not stop to gather belongings",
          "Once outside and at a safe distance, activate the Me-App alert",
          "Call BFP (Bureau of Fire Protection) hotlines immediately through the app",
          "Your location will help firefighters locate the scene quickly",
          "Notify emergency contacts that you are safe and evacuated",
          "Stay outside and away from the building until cleared by authorities",
        ],
        warning: {
          type: "Critical:",
          text: "Never go back inside a burning building. Stay low if trapped, cover nose/mouth, and signal for help.",
          color: "bg-red-900/40 border-red-600/60 text-red-100",
        },
      },
    },
    {
      id: 3,
      icon: Mountain,
      title: "4. Landslide",
      color: "from-orange-500/20 to-amber-500/20",
      borderColor: "border-orange-500/30",
      iconColor: "text-orange-400",
      content: {
        title: "Using Me-App During a Landslide:",
        tips: [
          "Listen for unusual sounds (trees cracking, boulders knocking together)",
          "Move away from the path of the landslide immediately",
          "Once safe, activate Me-App to alert authorities and contacts",
          "Contact MDRRMO/CDRRMO through emergency hotlines for rescue operations",
          "Your GPS location helps rescue teams locate affected areas",
          "Check for nearby alerts to help others who may be trapped",
        ],
        warning: {
          type: "Warning Signs:",
          text: "Cracks in ground, tilting trees/poles, sudden changes in water flow, or unusual sounds.",
          color: "bg-orange-900/40 border-orange-600/60 text-orange-100",
        },
      },
    },
    {
      id: 4,
      icon: ShieldAlert,
      title: "5. Harassment",
      color: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/30",
      iconColor: "text-purple-400",
      content: {
        title: "Using Me-App During Harassment:",
        tips: [
          "Discreetly activate the emergency alert to avoid escalating the situation",
          "Your location is immediately shared with emergency contacts",
          "The loud alarm can deter attackers and attract attention",
          "Call police hotlines directly through the app",
          "Emergency contacts receive your exact location for quick response",
          "Move toward populated areas if possible while alert is active",
        ],
        warning: {
          type: "Safety First:",
          text: "Your safety is paramount. If possible, move to a well-lit, populated area. Document details when safe.",
          color: "bg-purple-900/40 border-purple-600/60 text-purple-100",
        },
      },
    },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 text-white border-purple-500/30">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-3 text-blue-400">
            <Info className="w-7 h-7" />
            Safety Tips - Using Me-App in Emergencies
          </DialogTitle>
          <p className="text-sm text-gray-400 mt-2">
            Learn how to use Me-App effectively during different emergency situations
          </p>
        </DialogHeader>

        <ScrollArea className="pr-4 max-h-[calc(85vh-120px)]">
          <div className="space-y-3">
            {emergencySections.map((section) => (
              <div
                key={section.id}
                className={`rounded-xl border ${section.borderColor} bg-gradient-to-br ${section.color} backdrop-blur-sm overflow-hidden transition-all duration-300`}
              >
                <button
                  onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                  className="w-full px-5 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <section.icon className={`w-6 h-6 ${section.iconColor}`} />
                    <span className="font-semibold text-lg text-white">{section.title}</span>
                  </div>
                  {expandedSection === section.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>

                {expandedSection === section.id && (
                  <div className="px-5 pb-5 space-y-4 animate-in slide-in-from-top-2 duration-300">
                    <h4 className="font-semibold text-blue-300 text-base">{section.content.title}</h4>

                    <ul className="space-y-2.5">
                      {section.content.tips.map((tip, idx) => (
                        <li key={idx} className="flex gap-3 text-sm text-gray-200 leading-relaxed">
                          <span className="text-blue-400 mt-0.5 flex-shrink-0">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={`${section.content.warning.color} rounded-lg p-4 border`}>
                      <div className="flex gap-2">
                        <span className="font-bold flex-shrink-0">{section.content.warning.type}</span>
                        <span className="text-sm leading-relaxed">{section.content.warning.text}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* General Tips Section */}
            <div className="mt-6 rounded-xl border border-blue-500/30 bg-gradient-to-br from-blue-900/30 to-purple-900/30 backdrop-blur-sm p-5">
              <h3 className="text-lg font-bold text-white mb-4">General Tips for All Emergencies:</h3>
              <ul className="space-y-2.5">
                {[
                  "Keep your phone charged and accessible",
                  "Enable location services for accurate GPS tracking",
                  "Set up emergency contacts before an emergency occurs",
                  "Familiarize yourself with all Me-App features in advance",
                  "Share the Me-App with family, friends, and community members",
                ].map((tip, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-gray-200 leading-relaxed">
                    <span className="text-green-400 flex-shrink-0">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}

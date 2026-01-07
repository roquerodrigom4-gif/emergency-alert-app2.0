"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Phone, MapPin } from "lucide-react"

interface EmergencyHotline {
  name: string
  location: string
  phones: string[]
  type: "PDRRMO" | "CDRRMO" | "MDRRMO" | "BFP" | "PNP"
}

const EMERGENCY_HOTLINES: EmergencyHotline[] = [
  {
    name: "PDRRMO Nueva Ecija",
    location: "Nueva Ecija",
    phones: ["09163262365", "09219466959"],
    type: "PDRRMO",
  },
  {
    name: "CDRRMO Cabanatuan",
    location: "Cabanatuan",
    phones: ["09178511320", "09088811101"],
    type: "CDRRMO",
  },
  {
    name: "MDRRMO Bongabon",
    location: "Bongabon",
    phones: ["09755895929"],
    type: "MDRRMO",
  },
  {
    name: "MDRRMO Pantabangan",
    location: "Pantabangan",
    phones: ["09957324026"],
    type: "MDRRMO",
  },
  {
    name: "MDRRMO Rizal",
    location: "Rizal",
    phones: ["09759300039"],
    type: "MDRRMO",
  },
  {
    name: "Palayan City CDRRMO",
    location: "Palayan City",
    phones: ["0966 910 9674", "0920 574 1581", "044-940-4357"],
    type: "CDRRMO",
  },
  {
    name: "Palayan City BFP Station",
    location: "Palayan City",
    phones: ["0943 066 9962", "0917 173 8572", "044-940-1072"],
    type: "BFP",
  },
  {
    name: "Palayan City PNP Station",
    location: "Palayan City",
    phones: ["0909 721 5394", "0955 683 2498"],
    type: "PNP",
  },
]

const TYPE_COLORS = {
  PDRRMO: "bg-red-600 text-white",
  CDRRMO: "bg-orange-600 text-white",
  MDRRMO: "bg-yellow-600 text-white",
  BFP: "bg-blue-600 text-white",
  PNP: "bg-indigo-600 text-white",
}

interface EmergencyHotlinesDialogProps {
  isOpen: boolean
  onClose: () => void
}

export default function EmergencyHotlinesDialog({ isOpen, onClose }: EmergencyHotlinesDialogProps) {
  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone.replace(/\s/g, "")}`
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-gray-900 text-white border-2 border-red-600">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-red-500 flex items-center gap-2">
            <Phone className="w-6 h-6" />
            Emergency Hotlines
          </DialogTitle>
          <p className="text-sm text-gray-400 mt-2">Nueva Ecija Disaster Risk Reduction & Emergency Services</p>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {EMERGENCY_HOTLINES.map((hotline, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-white text-lg">{hotline.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <MapPin className="w-3 h-3 text-gray-400" />
                    <span className="text-sm text-gray-400">{hotline.location}</span>
                  </div>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${TYPE_COLORS[hotline.type]}`}>
                  {hotline.type}
                </span>
              </div>

              <div className="space-y-2">
                {hotline.phones.map((phone, phoneIndex) => (
                  <Button
                    key={phoneIndex}
                    onClick={() => handleCall(phone)}
                    variant="outline"
                    className="w-full justify-start bg-gray-700 hover:bg-red-600 hover:border-red-600 text-white border-gray-600 transition-colors"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    {phone}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-yellow-950 rounded-lg border-2 border-yellow-600">
          <p className="text-sm text-yellow-200">
            <strong>Important:</strong> These numbers connect to official emergency response services in Nueva Ecija.
            Call immediately if you need assistance.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

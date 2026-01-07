"use client"

import { Shield, Eye, Ear, Accessibility, Brain, Heart } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"

interface PwdAssistanceDialogProps {
  isOpen: boolean
  onClose: () => void
}

export default function PwdAssistanceDialog({ isOpen, onClose }: PwdAssistanceDialogProps) {
  const accessibilityBenefits = [
    {
      icon: Eye,
      disability: "Visual Impairment",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      benefits: [
        "Large, easy-to-find emergency button",
        "Audio alarm alerts nearby helpers",
        "Voice-friendly interface design",
        "High contrast visual elements",
      ],
    },
    {
      icon: Ear,
      disability: "Hearing Impairment",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      benefits: [
        "Visual location sharing on map",
        "Text-based emergency contact notifications",
        "No audio dependency for core features",
        "Visual alert indicators",
      ],
    },
    {
      icon: Accessibility,
      disability: "Mobility Challenges",
      color: "text-green-500",
      bg: "bg-green-500/10",
      benefits: [
        "One-touch emergency activation",
        "Automatic location sharing",
        "No need to explain whereabouts",
        "Quick access from any screen",
      ],
    },
    {
      icon: Brain,
      disability: "Cognitive Disabilities",
      color: "text-orange-500",
      bg: "bg-orange-500/10",
      benefits: [
        "Simple, intuitive interface",
        "Clear visual feedback",
        "Minimal steps to get help",
        "Familiar emergency concept",
      ],
    },
    {
      icon: Heart,
      disability: "Elderly Users",
      color: "text-red-500",
      bg: "bg-red-500/10",
      benefits: ["Large touch targets", "High contrast design", "Familiar whistle concept", "Easy to understand icons"],
    },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] bg-gray-900 text-white border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <Shield className="w-6 h-6 text-purple-500" />
            </div>
            PWD Assistance
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="pr-4 max-h-[60vh]">
          <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-lg p-4 border border-purple-700/50">
              <p className="text-gray-200 leading-relaxed">
                This emergency whistle app is designed with accessibility at its core, providing a lifeline for people
                with various disabilities. Everyone deserves to feel safe and have quick access to help.
              </p>
            </div>

            {/* Accessibility Benefits */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-200">How This App Helps People with Disabilities</h3>
              {accessibilityBenefits.map((item, index) => (
                <div key={index} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`p-2 rounded-lg ${item.bg} flex-shrink-0`}>
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <h4 className="font-semibold text-white">{item.disability}</h4>
                  </div>
                  <ul className="space-y-2 ml-11">
                    {item.benefits.map((benefit, i) => (
                      <li key={i} className="flex gap-3 text-sm text-gray-400">
                        <span className={`${item.color} flex-shrink-0`}>✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Key Features for PWD */}
            <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-lg p-4 border border-blue-700/50">
              <h3 className="text-lg font-semibold text-white mb-3">Universal Access Features</h3>
              <div className="grid grid-cols-1 gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-sm text-gray-300">One-tap emergency activation</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="text-sm text-gray-300">Automatic location sharing</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                  <span className="text-sm text-gray-300">Large, clear buttons and text</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  <span className="text-sm text-gray-300">Multiple alert methods (sound + visual)</span>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <p className="text-sm text-gray-400 leading-relaxed text-center">
                Help is just one tap away, regardless of your abilities or circumstances. Stay safe and connected with
                our inclusive emergency system.
              </p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}

"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { X, Plus, Trash2, Users, Phone, Loader2 } from "lucide-react"

interface EmergencyContact {
  id: string
  user_id: string
  contact_name: string
  contact_phone: string
  contact_email?: string
}

interface EmergencyContactsDialogProps {
  userId: string
  isOpen: boolean
  onClose: () => void
}

export default function EmergencyContactsDialog({ userId, isOpen, onClose }: EmergencyContactsDialogProps) {
  const [contacts, setContacts] = useState<EmergencyContact[]>([])
  const [newContact, setNewContact] = useState({ name: "", phone: "", email: "" })
  const [isAdding, setIsAdding] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    if (isOpen) {
      fetchContacts()
    }
  }, [isOpen, userId])

  const fetchContacts = async () => {
    setIsLoading(true)
    setLoadError(null)

    const { data, error } = await supabase.from("emergency_contacts").select("*").eq("user_id", userId)

    setIsLoading(false)

    if (error) {
      console.error("Error fetching contacts:", error)
      setLoadError("Failed to load contacts. Please check your internet connection.")
    } else {
      setContacts(data || [])
      setLoadError(null)
    }
  }

  const handleAddContact = async () => {
    if (!newContact.name || !newContact.phone) return

    setIsLoading(true)
    setSaveError(null)

    const { error } = await supabase.from("emergency_contacts").insert({
      user_id: userId,
      contact_name: newContact.name,
      contact_phone: newContact.phone,
      contact_email: newContact.email || null,
    })

    setIsLoading(false)

    if (error) {
      console.error("Error adding contact:", error)
      setSaveError("Failed to add contact. Please check your internet connection and try again.")
    } else {
      setNewContact({ name: "", phone: "", email: "" })
      setIsAdding(false)
      setSaveError(null)
      fetchContacts()
    }
  }

  const handleDeleteContact = async (contactId: string) => {
    setIsLoading(true)
    setSaveError(null)

    const { error } = await supabase.from("emergency_contacts").delete().eq("id", contactId)

    setIsLoading(false)

    if (error) {
      console.error("Error deleting contact:", error)
      setSaveError("Failed to delete contact. Please check your internet connection.")
    } else {
      setSaveError(null)
      fetchContacts()
    }
  }

  const handleManualCall = (phone: string, name: string) => {
    const telLink = `tel:${phone.replace(/[^0-9+]/g, "")}`
    window.location.href = telLink
    console.log(`Manual call initiated to ${name} at ${phone}`)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-900 rounded-2xl w-full max-w-md border-2 border-red-600 max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6 text-red-500" />
              <h2 className="text-xl font-bold text-white">Emergency Contacts</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-gray-800 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-sm text-gray-400 mt-2">Add people to notify when you activate emergency</p>
        </div>

        {/* Load Error Display */}
        {loadError && (
          <div className="mx-6 mt-4 p-3 bg-red-900/50 border border-red-600 rounded-lg">
            <p className="text-sm text-red-300">{loadError}</p>
            <button onClick={fetchContacts} className="text-xs text-red-400 hover:text-red-300 underline mt-1">
              Retry
            </button>
          </div>
        )}

        {/* Save Error Display */}
        {saveError && (
          <div className="mx-6 mt-4 p-3 bg-red-900/50 border border-red-600 rounded-lg">
            <p className="text-sm text-red-300">{saveError}</p>
          </div>
        )}

        {/* Contacts List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {/* Loading Spinner While Fetching */}
          {isLoading && contacts.length === 0 && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 text-red-500 animate-spin" />
            </div>
          )}

          {!isLoading && contacts.length === 0 && !isAdding && (
            <div className="text-center py-8 text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No emergency contacts yet</p>
              <p className="text-xs mt-2">Add contacts to receive automatic alerts</p>
            </div>
          )}

          {contacts.map((contact) => (
            <div key={contact.id} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="font-semibold text-white">{contact.contact_name}</div>
                  <div className="text-sm text-gray-400 mt-1">{contact.contact_phone}</div>
                  {contact.contact_email && <div className="text-xs text-gray-500 mt-1">{contact.contact_email}</div>}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleManualCall(contact.contact_phone, contact.contact_name)}
                    disabled={isLoading}
                    className="text-green-400 hover:text-green-300 p-2 hover:bg-green-950 rounded-lg transition-colors shadow-md hover:shadow-lg disabled:opacity-50"
                    title={`Call ${contact.contact_name}`}
                  >
                    <Phone className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDeleteContact(contact.id)}
                    disabled={isLoading}
                    className="text-red-400 hover:text-red-300 p-2 hover:bg-red-950 rounded-lg transition-colors disabled:opacity-50"
                    title="Delete contact"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Add New Contact Form */}
          {isAdding && (
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-red-600">
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Name *</label>
                  <input
                    type="text"
                    value={newContact.name}
                    onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                    disabled={isLoading}
                    className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500 disabled:opacity-50"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Phone *</label>
                  <input
                    type="tel"
                    value={newContact.phone}
                    onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                    disabled={isLoading}
                    className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500 disabled:opacity-50"
                    placeholder="+639123456789"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Email (optional)</label>
                  <input
                    type="email"
                    value={newContact.email}
                    onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                    disabled={isLoading}
                    className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500 disabled:opacity-50"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddContact}
                    disabled={!newContact.name || !newContact.phone || isLoading}
                    className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:text-gray-500 text-white py-2 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      "Save Contact"
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setIsAdding(false)
                      setNewContact({ name: "", phone: "", email: "" })
                      setSaveError(null)
                    }}
                    disabled={isLoading}
                    className="px-4 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg font-semibold text-sm transition-colors disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Add Button */}
        {!isAdding && (
          <div className="p-6 border-t border-gray-700">
            <button
              onClick={() => setIsAdding(true)}
              disabled={isLoading}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              <Plus className="w-5 h-5" />
              Add Contact
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

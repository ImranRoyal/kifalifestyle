"use client"
import { useState } from "react"
import emailjs from "@emailjs/browser"

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    message: ""
  })

  const [status, setStatus] = useState<null | "sending" | "success" | "error">(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")

    emailjs
      .send(
        "service_3s6p67r",       // ✅ তোমার Service ID
        "template_p4aoaev",      // ✅ তোমার Template ID
        formData,
        "IccTt_n0SNQmTOhs9"      // ✅ তোমার Public Key
      )
      .then(
        () => {
          setStatus("success")
          setFormData({ name: "", business: "", email: "", phone: "", message: "" })
        },
        () => {
          setStatus("error")
        }
      )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 max-w-lg"
    >
      {/* Inputs */}
      <input
        type="text"
        name="name"
        placeholder="Your Name *"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full border rounded p-2 text-gray-900 placeholder-gray-500"
      />

      <input
        type="text"
        name="business"
        placeholder="Business Name (Optional)"
        value={formData.business}
        onChange={handleChange}
        className="w-full border rounded p-2 text-gray-900 placeholder-gray-500"
      />

      <input
        type="email"
        name="email"
        placeholder="Email *"
        value={formData.email}
        onChange={handleChange}
        required
        className="w-full border rounded p-2 text-gray-900 placeholder-gray-500"
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone / WhatsApp *"
        value={formData.phone}
        onChange={handleChange}
        required
        className="w-full border rounded p-2 text-gray-900 placeholder-gray-500"
      />

      <textarea
        name="message"
        placeholder="Message / Product Interest *"
        value={formData.message}
        onChange={handleChange}
        required
        rows={4}
        className="w-full border rounded p-2 text-gray-900 placeholder-gray-500"
      />

      {/* ✅ Send Enquiry Button - UPDATED TO PINK */}
      <button
        type="submit"
        className="px-6 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-500 transition shadow-md font-medium"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending..." : "Send Enquiry"}
      </button>

      {/* Status messages */}
      {status === "success" && (
        <p className="text-green-600 mt-2">✅ Thank you! We will contact you soon.</p>
      )}
      {status === "error" && (
        <p className="text-red-600 mt-2">❌ Something went wrong. Please try again.</p>
      )}
    </form>
  )
}

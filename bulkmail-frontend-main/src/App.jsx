import { useState } from "react"
import axios from "axios"
import * as XLSX from "xlsx"

function App() {

  const [input, setinput] = useState("")
  const [status, setstatus] = useState(false)
  const [EmailList, setEmailList] = useState([])

  const handlebutton = () => {
    setstatus(true)
    axios.post("https://bulkmail-backend-pwme.onrender.com/sendmail", { input: input, EmailList: EmailList })
      .then((data) => {
        console.log(data)
        if (data.data === true) {
          alert("email sent successfully")
          setstatus(false)
        }
        else {
          alert("email sent failed")
        }
      })
  }

  const handleEmail = (e) => {
    const file = e.target.files[0]
    const reader = new FileReader()

    reader.onload = (e) => {
      const data = e.target.result
      const workbook = XLSX.read(data, { type: "binary" })
      const SheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[SheetName]
      const emaillist = XLSX.utils.sheet_to_json(worksheet, { header: "A" })

      const totalemail = emaillist.map((item) => {
        return item.A
      })
      setEmailList(totalemail)
      console.log(totalemail)
    }
    reader.readAsBinaryString(file)
  }

  return (

    <div className="font-sans">
      {/* Header */}
      <header className="bg-teal-600 text-white p-6 shadow-md">
        <h1 className="text-3xl sm:text-4xl font-bold text-center">📧 BulkMail Pro</h1>
        <p className="text-center mt-2 text-gray-200 text-lg">
          Effortlessly manage and send professional email campaigns.
        </p>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-600 to-orange-500 text-white py-14 px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-200 to-orange-200">
          Reach Your Audience Instantly
        </h2>
        <p className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto">
          Upload your subscriber list, craft personalized messages, and deliver campaigns directly to inboxes. Track performance and save time with automated bulk email sending.
        </p>
      </section>

      {/* Main Content */}
      <main className="bg-gray-100 min-h-screen flex flex-col items-center px-4 py-12 space-y-8">

        {/* Email Content Input */}
        <textarea
          onChange={(e) => setinput(e.target.value)}
          className="w-full sm:w-3/4 md:w-1/2 h-44 p-4 border rounded-lg resize-none shadow focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-800"
          placeholder="Compose your email content here…">
        </textarea>

        {/* File Upload */}
        <div className="w-full sm:w-3/4 md:w-1/2">
          <label
            htmlFor="file-upload"
            className="flex items-center justify-center w-full p-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-white hover:bg-gray-200 transition">
            <input
              id="file-upload"
              type="file"
              className="hidden"
              onChange={handleEmail} />
            <span className="text-gray-600 font-medium text-lg">
              📁 Upload Excel or CSV file with subscriber emails
            </span>
          </label>
        </div>

        {/* Email Count */}
        <p className="text-gray-900 text-lg">
          📬 Total subscribers loaded: <strong>{EmailList.length}</strong>
        </p>

        {/* Send Button */}
        <button
          onClick={handlebutton}
          className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition duration-300 disabled:opacity-50"
          disabled={status}>
          {status ? "Sending Emails…" : "Send Campaign"}
        </button>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center p-6 mt-12">
        <p className="text-sm text-gray-400">
          MOHAMED ANSIF  © {new Date().getFullYear()}. All rights reserved.
        </p>
      </footer>
    </div>

  )
}

export default App
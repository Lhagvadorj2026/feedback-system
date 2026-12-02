"use client"

import { useState } from "react"

const Home = () => {
  const [error, setError] = useState("")
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get("name")
    const email = formData.get("email")
    const phone = formData.get("phone")

    if ((typeof name === "string") && (name.length === 0)) {
      setError("Name zaaval boglon vv")
    } else {
      setError("")
    }
    let trimmedEmail = ""
    if (typeof email === "string") {
      trimmedEmail = email.trim()
    }

    if (trimmedEmail.includes("@") === false) {
      setError("email zaaval boglon vv")
    } else (setError(""))
  }
  return (
    <div>
      <form onSubmit={handleSubmit} action="">
        <div>
          <label htmlFor="name" >name</label>
          <input id="name" name="name" type="text" />
          <p className="text-red-700">
            {error}
          </p>
        </div>
        <div>
          <label htmlFor="email">email</label>
          <input id="email" name="email" type="email" />
          <p>
            {error}
          </p>
        </div>
        <div>
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="sel" />
        </div>
        <div>
          <button type="submit" className="">submit</button>
        </div>

      </form>
    </div>
  )
}

export default Home
document.getElementById("studentForm").addEventListener("submit", async (e) => {
    e.preventDefault()

       const name = document.getElementById("name").value
    const age = document.getElementById("age").value
    const className = document.getElementById("class").value
    const chem = document.getElementById("chem").value
    const phy = document.getElementById("phy").value
    const bio = document.getElementById("bio").value
    const maths = document.getElementById("maths").value

    const res = await fetch("http://localhost:3000/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name,
            age,
            class: className,
            chem,
            phy,
            bio,
            maths
        })
    })

    const result = await res.json()
    alert(result.msg)

    if (res.ok) {
        window.location.href = "/"
    }
})

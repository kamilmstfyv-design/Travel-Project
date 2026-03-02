import { NextResponse } from "next/server";
import { Resend } from "resend";


const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
    try {
        const { name, email, message, phone } = await req.json()
        const { data, error } = await resend.emails.send({
            from: "onboarding@resend.dev",
            to: "kamil.mstfyv@gmail.com",
            subject: "Hello from Resend",
            html: `<p>Name: ${name}</p><p>Email: ${email}</p><p>Message: ${message}</p><p>Phone: ${phone}</p>`,
        })
        return NextResponse.json({ message: "Email sent successfully" }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
    }
}
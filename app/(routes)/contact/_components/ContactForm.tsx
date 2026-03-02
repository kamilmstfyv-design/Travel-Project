'use client'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form"
const formSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z.string().email({ message: "Invalid email address" }),
    message: z.string().min(10, { message: "Message must be at least 10 characters" }),
    phone: z.string().min(10, { message: "Phone must be at least 10 characters" }),
})
const ContactForm = () => {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
            phone: "",
        },
    })
    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                body: JSON.stringify(values),
            })
            const data = await response.json()
            console.log(data)
        } catch (error) {
            console.error(error)
        }
    }
    return (
        <div>
            <Form {...form} >
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6 max-w-md mx-auto p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition-shadow duration-300 hover:scale-105"
                >
                    {/* NAME FIELD */}
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                    <input {...field} placeholder="John Doe" className="w-full border rounded-md p-2 focus:outline-orange-500" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* EMAIL FIELD */}
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                    <input {...field} type="email" placeholder="example@mail.com" className="w-full border rounded-md p-2 focus:outline-orange-500" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* PHONE FIELD */}
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl>
                                    <input {...field} type="tel" placeholder="+994 -- --- -- --" className="w-full border rounded-md p-2 focus:outline-orange-500" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* MESSAGE FIELD */}
                    <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Message</FormLabel>
                                <FormControl>
                                    <textarea
                                        {...field}
                                        rows={4}
                                        placeholder="Your message here..."
                                        className="w-full border rounded-md p-2 focus:outline-orange-500"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />


                    <button
                        type="submit"
                        className="w-full bg-orange-500 text-white font-bold py-3 rounded-md hover:bg-orange-600 transition-colors"
                    >
                        Send Message
                    </button>
                </form>
            </Form>
        </div>
    )
}

export default ContactForm
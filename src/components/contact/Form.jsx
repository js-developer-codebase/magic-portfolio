"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "sonner";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { scale: 0 },
  show: { scale: 1 },
};

export default function Form() {
  const [result, setResult] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    setResult("Sending...");
    const toastId = toast.loading("Sending your message...");

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("message", data.message);

    // Your Web3Forms access key
    formData.append("access_key", "f6cbdfd9-ed95-4ebe-814b-68b35bafeab1");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const json = await response.json();

      if (json.success) {
        setResult("Form submitted successfully!");
        toast.success("Message sent successfully!", { id: toastId });
        reset();
      } else {
        setResult("Error submitting the form.");
        toast.error("Something went wrong!", { id: toastId });
      }
    } catch (error) {
      setResult("Network error.");
      toast.error("Network error, please try again.", { id: toastId });
    }
  };

  return (
    <>
      <Toaster richColors={true} />

      <motion.form
        variants={container}
        initial="hidden"
        animate="show"
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md w-full flex flex-col items-center justify-center space-y-4"
      >
        <motion.input
          variants={item}
          type="text"
          placeholder="name"
          {...register("name", {
            required: "This field is required!",
            minLength: {
              value: 3,
              message: "Name should be at least 3 characters long.",
            },
          })}
          className="w-full p-2 rounded-md shadow-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 custom-bg"
        />
        {errors.name && (
          <span className="text-accent self-start">{errors.name.message}</span>
        )}

        <motion.input
          variants={item}
          type="email"
          placeholder="email"
          {...register("email", {
            required: "This field is required!",
          })}
          className="w-full p-2 rounded-md shadow-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 custom-bg"
        />
        {errors.email && (
          <span className="text-accent self-start">{errors.email.message}</span>
        )}

        <motion.textarea
          variants={item}
          placeholder="message"
          {...register("message", {
            required: "This field is required!",
            maxLength: {
              value: 500,
              message: "Message must be less than 500 characters.",
            },
            minLength: {
              value: 5,
              message: "Message must be at least 5 characters.",
            },
          })}
          className="w-full p-2 rounded-md shadow-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 custom-bg"
        />
        {errors.message && (
          <span className="text-accent self-start">{errors.message.message}</span>
        )}

        <motion.input
          variants={item}
          value="Cast your message!"
          className="px-10 py-4 rounded-md shadow-lg bg-background border border-accent/30 hover:shadow-glass-sm backdrop-blur-sm cursor-pointer capitalize"
          type="submit"
        />

        <span className="text-sm text-accent">{result}</span>
      </motion.form>
    </>
  );
}

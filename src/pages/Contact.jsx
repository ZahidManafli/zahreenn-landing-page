import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaHome, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Banner from "../components/Banner";
import ContactLay from "../components/contactLay";

export default function Contact() {
    return (
        <>
        {/* <Banner         content={"Əlaqə"}
        link={"contact"}
        desc={"Əlaqə"} /> */}
        <ContactLay />
        </>
    )
}

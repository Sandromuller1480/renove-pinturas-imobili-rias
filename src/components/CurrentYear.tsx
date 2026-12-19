"use client";
import { useEffect,useState } from "react";
export function CurrentYear(){const[year,setYear]=useState(2026);useEffect(()=>{const frame=requestAnimationFrame(()=>setYear(new Date().getFullYear()));return()=>cancelAnimationFrame(frame)},[]);return <>{year}</>}

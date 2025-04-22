"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadUserThunk } from "../lib/features/auth/loadUserSlice";  

export default function AppInitializer() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadUserThunk());  
  }, [dispatch]);

  return null;  
}

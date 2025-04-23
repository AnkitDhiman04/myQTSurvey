"use client";

import cookies from "js-cookie";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadUserThunk } from "../lib/reducers/auth/loadUserSlice";  

export default function AppInitializer() {
  const dispatch = useDispatch();

  useEffect(() => {
   
  dispatch(loadUserThunk());  
  }, [dispatch]);

  return null;  
}

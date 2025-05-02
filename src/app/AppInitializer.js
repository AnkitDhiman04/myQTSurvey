"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getUser } from "../lib/reducers/auth/loadUserSlice";  

export default function AppInitializer() {
  const dispatch = useDispatch();

  useEffect(() => {
   
  dispatch(getUser());  
  }, [dispatch]);

  return null;  
}

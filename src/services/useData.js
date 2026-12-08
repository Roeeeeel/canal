import {useEffect,useState} from 'react'
export function useData(fn,deps=[]){const[data,setData]=useState(null),[error,setError]=useState(null)
 useEffect(()=>{setData(null);setError(null);fn().then(setData).catch(setError)},deps) // eslint-disable-line
 return{data,error}}

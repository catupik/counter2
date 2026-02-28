import './App.css'

import {useEffect, useState} from "react";

import {CounterPanel} from "./CounterPanel.tsx";
import {CounterSettingPanel} from "./CounterSettingPanel.tsx";



export const App = () => {

    useEffect(() => {
        let maxValueAsString = localStorage.getItem('maxValue')
        let minValueAsString = localStorage.getItem('minValue')

        if(maxValueAsString && minValueAsString){

            setMaxValue(JSON.parse(maxValueAsString))
            setStartValue(JSON.parse(minValueAsString))
            setValue(JSON.parse(minValueAsString))
        }
    }, []);


 const [value, setValue] = useState(0);
 const [isEditing, setIsEditing] = useState(false);
   const [maxValue, setMaxValue] = useState(0);
   const [startValue, setStartValue] = useState(0);
   const [wrongValue, setWrongValue] = useState(false)

   const setMaxAndStartValue = (maximumValue: number, minimumValue: number)=> {
       setMaxValue(maximumValue)
       setStartValue(minimumValue)
       setValue(minimumValue)

       localStorage.setItem('maxValue', JSON.stringify(maximumValue))
       localStorage.setItem('minValue', JSON.stringify(minimumValue))
       setIsEditing(false)
   }



 const increaseCounter = () => {

     if (value < maxValue) {
         setValue(prev => prev + 1)

     }

 }

 const resetCounter = () => {
        setValue(startValue)
 }

  return (
      <div className="app">
          <CounterSettingPanel setMaxAndStartValue={setMaxAndStartValue} maxValue={maxValue} startValue={startValue} setIsEditing={setIsEditing} wrongValue={wrongValue} setWrongValue={setWrongValue}/>
        <CounterPanel minValue={startValue} maxValue={maxValue} value={value} increaseCounter={increaseCounter} resetCounter={resetCounter} isEditing={isEditing} wrongValue={wrongValue}/>

      </div>
  )
}

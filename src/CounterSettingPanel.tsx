import {Button} from "./Button.tsx";
import {ChangeEvent, useEffect, useState} from "react";

export type CounterSettingPanelPropsType = {
    maxValue: number;
    startValue: number;
    wrongValue: boolean;
    setIsEditing: (newValue: boolean)=>void
    setWrongValue: (newValue: boolean)=>void
    setMaxAndStartValue: (maximumValue: number, minimumValue: number) => void;
}

export const CounterSettingPanel = ({maxValue, startValue, wrongValue, setIsEditing, setMaxAndStartValue, setWrongValue} : CounterSettingPanelPropsType) => {

    useEffect(()=>{
        setMaxValueDraft(maxValue)
        setMinValueDraft(startValue)}, [maxValue, startValue])


    const [maxValueDraft, setMaxValueDraft] = useState(maxValue);
    const [minValueDraft, setMinValueDraft] = useState(startValue);


    const onChangeSetMaxValueHandler = (e: ChangeEvent<HTMLInputElement>) =>{

        const value = +e.currentTarget.value
        setIsEditing(true)
        setMaxValueDraft(value)
        const isWrong = value < 0 || value <= minValueDraft || minValueDraft < 0
        setWrongValue(isWrong)


    }
    const onChangeSetMinValueHandler = (e:ChangeEvent<HTMLInputElement>) =>{

        const value = +e.currentTarget.value
        setIsEditing(true)
        setMinValueDraft(value)
        const isWrong = value < 0 || value >= maxValueDraft || maxValueDraft < 0
        setWrongValue(isWrong)


    }

    const setMaxAndStartValueHandler = ()=>{
        setMaxAndStartValue(maxValueDraft, minValueDraft)

    }

    return (
        <div className="counter">
            <div className='inputs-container'>
                <div className='input-container'>
                    <span>max value</span>
                    <input type="number" value={maxValueDraft}  step='1'
                           className={wrongValue? 'input-error': ''}
                    onChange={onChangeSetMaxValueHandler}/>
                </div>
                <div className='input-container'>
                    <span>start value</span>
                    <input type="number" value={minValueDraft}  step='1'
                           className={wrongValue? 'input-error': ''}
                           onChange={onChangeSetMinValueHandler}/>
                </div>

            </div>
            <div className={"button-container"}>
                <Button className='big-button' disabled={wrongValue} title={'set'} onClick={setMaxAndStartValueHandler}/>
            </div>

        </div>
    );
};


import {Button} from "./Button.tsx";


type CounterPropsType = {
    increaseCounter: () => void
    resetCounter: () => void
    value: number
    minValue: number
    maxValue: number
    isEditing: boolean
    wrongValue: boolean

};
export const CounterPanel = ({minValue, maxValue, resetCounter, value,isEditing, increaseCounter, wrongValue}: CounterPropsType) => {


    return (
        <div className="counter">
            <div className="counter-container">
                {wrongValue ? (
                    <p className="p-red">Incorrect value!</p>
                ) : isEditing ? (
                    <p>Enter values and press 'set'</p>
                ) : (
                    <p className={value === maxValue ? "p-red" : "p"}>
                        {value}
                    </p>
                )}
            </div>


            <div className={"button-container"}>
            <Button className={"big-button"} disabled={value >= maxValue || isEditing ? true : false} title={"inc"} onClick={increaseCounter}/>
            <Button className={"big-button"} disabled={value === minValue ||isEditing ? true : false} title={"reset"} onClick={resetCounter}/>
            </div>
        </div>
    );
};
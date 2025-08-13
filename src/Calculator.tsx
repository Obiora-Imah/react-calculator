import React, { use } from "react";
import {useState} from "react";
import Button from "./Button";

const Calculator: React.FC = () => {
    const [result, setResult] = useState("0");
    const [input1, setInput1] = useState("0");
    const [input2, setInput2] = useState("");

    const splitString = (input: string, delimiter: string) => {
        const parts = input.split(delimiter);
        return parts.map(part => part.trim());
    }

    const onClick = () => {
        let vals = [];
        let left = "";
        let right = "";
            switch (true) {
                case input1.indexOf("+") !== -1:
                    vals = splitString(input1, "+")
                    left = vals[0];
                    right = vals[1];
                    console.log("left", left, "right", right, "operator", "+");
                    setResult((mergeValues(left, right, "+")).toString());
                    break;
                case input1.indexOf("-") !== -1:
                    vals = splitString(input1, "-")
                    left = vals[0];
                    right = vals[1];
                    setResult((mergeValues(left, right, "-")).toString());
                    break;
                case input1.indexOf("*") !== -1:
                    vals = splitString(input1, "*")
                    left = vals[0];
                    right = vals[1];
                    setResult((mergeValues(left, right, "*")).toString());
                    break;
                case input1.indexOf("/") !== -1:
                    vals = splitString(input1, "/")
                    if (parseFloat(vals[1]) !== 0) {
                        setResult((mergeValues(vals[0], vals[1], "/")).toString());
                    }
                    else {
                        setResult("Error");
                    }
                    break;
            }
        setInput2(input1);
        setInput1("0");
    }


    const calculate = (left: string, right: string, operator: string) => {
        let res = 0;
       switch (operator) {
            case "+":
                res = parseFloat(left) + parseFloat(right);
                break
            case "-":
                res= parseFloat(left) - parseFloat(right);
                break
            case "*":
                res=   parseFloat(left) * parseFloat(right);
                break
            case "/":
                if (parseFloat(right) !== 0) {
                    res = parseFloat(left) / parseFloat(right);
                    break;
                }
                else {
                    res = -1; // Error case
                    break;
                }
            } 
            return res;
    }

    const mergeValues = (left: string, right: string, operator: string) => {
        let res = "";
        let vals =[];

                console.log("right", right);
                console.log("left", left);
                console.log("operator", operator);
        switch (true) {
            case right.includes("+"):
                vals = splitString(right, "+")
                console.log("vals", vals);
                console.log("left", left, "vals[0]", vals[0], "vals[1]", vals[1], "operator", operator);
                res = (calculate(left, parseFloat(mergeValues(vals[0], vals[1], "+")).toString(), operator)).toString();
                break;
            case right.includes("-"):
                vals = splitString(right, "-")
                res = (calculate(left, parseFloat(mergeValues(vals[0], vals[1], "-")).toString(), operator)).toString();
                break;
            case right.includes("*"):
                vals = splitString(right, "*")
                res = (calculate(left, parseFloat(mergeValues(vals[0], vals[1], "*")).toString(), operator)).toString();
                break;
            case right.includes("/"):
                vals = splitString(right, "/")
                if (parseFloat(vals[1]) !== 0) {
                    res = (calculate(left, parseFloat(mergeValues(vals[0], vals[1], "/")).toString(), operator)).toString();
                }
                else {
                    res = "Error";
                }
                break;
            default:
                res = calculate(left, right, operator).toString();
                console.log("default case", res);
                break;
                
        }
        return res;
    }



    const clearInput = () => {
        setInput1("0");
        setInput2("0");
        setResult("");
    }

    const style = {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '10px',
        marginTop: '20px',
    }

    const enterValue = (value: string) => {
        if(input1 === "0") {
            setInput1(value);
        } else {
            setInput1(input1 + value);
        }
    }

    return (
    <div style={{ border: '2px solid black', borderRadius: '10px', padding: '20px', backgroundColor: '#282c34', color: 'white' }}>   
      <h4>Calculator</h4>

      <div style={{ backgroundColor: 'white', padding: '20px' }}>
        <span style={{color: 'black', fontSize: "14px", textAlign: "left", padding: "0", display: "block"}}>{result && `${input2} = `} {result}</span>
        <input type="text" value={input1} onChange={(e) => setInput1(e.target.value)} />
      </div>

      <div style={style}>
        <Button label="AC" onClick={clearInput} />
        <Button label="=" onClick={onClick} />
        <Button label="0" onClick={() => enterValue("0")} />
        <Button label="*" onClick={() => enterValue("*")} />

      </div>
      <div style={style}>
        <Button label="1" onClick={() => enterValue("1")} />
        <Button label="2" onClick={() => enterValue("2")} />
        <Button label="3" onClick={() => enterValue("3")} />
        <Button label="+" onClick={() => enterValue("+")} />
      </div>
      <div style={style}>
        <Button label="4" onClick={() => enterValue("4")} />
        <Button label="5" onClick={() => enterValue("5")} />
        <Button label="6" onClick={() => enterValue("6")} />
        <Button label="-" onClick={() => enterValue("-")} />
      </div>
      <div style={style}>
        <Button label="7" onClick={() => enterValue("7")} />
        <Button label="8" onClick={() => enterValue("8")} />
        <Button label="9" onClick={() => enterValue("9")} />
        <Button label="/" onClick={() => enterValue("/")} />
      </div>
      
    </div>
  );
};

export default Calculator;

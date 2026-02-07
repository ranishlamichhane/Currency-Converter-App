import React from "react";
import { useId } from "react";
function Input({
    label,
    className,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions=[],
    selectCurrency='usd',
    amountDisable=false,
    currencyDisable=false,
}){

    const amountInputId=useId();


    return(
<>


 {/* inputBox */}
<div className={` h-25 py-2  px-10  rounded-lg text-sm flex ${className} text-white border-2  bg-transparent  shadow-2xl`}>
<div className="w-1/2">
<label
htmlFor={amountInputId} 
className="text-white mb-2 inline-block"
>
    {label}
</label>
<input 
id={amountInputId}

className="bg-transparent outline-none w-full py-1.5 bac "
placeholder="Amount.."
disabled={amountDisable}
value={amount}
onChange={(e)=>onAmountChange &&
 onAmountChange(e.target.value)}
/>
</div>



<div className="w-1/2 flex flex-wrap justify-end text-right">
<p className="text-white mb-2 w-full">
    Currency Type
</p>



{/* for optionss */}
<select className="rounded-lg p-1 bg-transparent cursor-pointer outline none"
value={selectCurrency}
onChange={(e)=>onCurrencyChange&&
    onCurrencyChange(e.target.value)
}
disabled={currencyDisable}
>
{currencyOptions.map((currency)=>
    (<option    key={currency}   value={currency}>
    {currency}
    </option>) )}
</select>
</div>
</div>
</>

    )
}


export default Input;
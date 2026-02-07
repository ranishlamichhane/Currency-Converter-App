import { useEffect, useState } from 'react'
import Input from './Components/Input'
import useCurrencyInfo from './hooks/useCurrencyInfo'

function App() {
  const [amount, setAmount] = useState("")
  const [from, setFrom] = useState("USD")
  const [to, setTo] = useState("NPR")
  const [convertedAmount, setConvertedAmount] = useState("")

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }

  const convert = () => {
    if (!currencyInfo[to]|| amount==="") return
    setConvertedAmount(amount * currencyInfo[to])
  }

  useEffect(()=>{
 if(amount==="") setConvertedAmount("")
  },[amount])

  return (
    <div
      className="h-screen flex justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiZSQYI7ms1qWlZtj5Ws3NtZBboCrt8kbmff7gs17daxQUhK3UDMKsWWqkGpMcbIko8suBFhynrOEETbAHv3QzmRiiqXheRwXySwb1DhHW7rCf_n15X8aU7uI2yIMQRkWpbRm-Hrxl98P-V/w0/sunrise-landscape-art-scenery-nature-uhdpaper.com-8K-176.jpg')",
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="
        relative
        bg-transparent backdrop-blur-xl/2x
        rounded-xl p-6 w-max
        shadow-[0_25px_50px_rgba(0,0,0,0.8)]
      ">

        <form
          onSubmit={(e) => {
            e.preventDefault()
            convert()
          }}
          className=" space-y-4"
        >

          {/* FROM */}
          <Input
            label="From"
            amount={amount}
            currencyOptions={options}
            selectCurrency={from}
            onCurrencyChange={setFrom}
            onAmountChange={setAmount}
          />

          {/* SWAP */}
          <div className="flex justify-center  ">
            <button
              type="button"
              onClick={swap}
              className="
                bg-transparent hover:backdrop-blur-lg/2
                text-white font-bold
                p-6 rounded-2xl
                shadow-md
                hover:shadow-[0_0_12px_rgba(203,213,245,0.25)]
                transition-all
              "
            >
              Swap ⇅
            </button>
          </div>

          {/* TO */}
          <Input
            label="To"
            amount={convertedAmount}
            currencyOptions={options}
            selectCurrency={to}
            onCurrencyChange={setTo}
            amountDisable
          />

          {/* SUBMIT */}
          <button
            className="
              w-full mt-5 
              bg-transparent backdrop-blur-sm
              text-[#e5e7eb]
              py-3 rounded-lg
              font-bold
              transition-colors
            x   hover:shadow-[0_0_10px_rgba(203,213,245,0.2)]
            "
          >
            Convert {from} → {to}
          </button>

        </form>
      </div>
    </div>
  )
}

export default App

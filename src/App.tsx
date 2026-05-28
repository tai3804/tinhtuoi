import { useRef, useState } from "react"

function App() {
  const [name, setName] = useState('')
  const [age, setAge] = useState<number | null>(null)
  const [result, setResult] = useState<string>('')
  const [nameErr, setNameErr] = useState<string>('')
  const [ageErr, setAgeErr] = useState<string>('')
  const [hasContinued, setHasContinued] = useState(false)
  const [buttonPos, setButtonPos] = useState({ left: 0, top: 0 })
  const buttonAreaRef = useRef<HTMLDivElement>(null)
  const calculateButtonRef = useRef<HTMLButtonElement>(null)
  const [taiAnswer, setTaiAnswer] = useState<'co' | 'ko' | ''>('')

  const isNgocName = (value: string) => {
    const normalized = value
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
    return normalized.includes("ngoc")
  }

  const isTaiName = (value: string) => {
    const normalized = value
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
    return normalized.includes("tai")
  }

  const validateName = (value: string) => {
    if (!value.trim()) {
      setNameErr('Tên phải có ít nhất 2 ký tự, chỉ được chứa ký tự chữ và khoảng trắng')
      return false
    }
    if (value.trim().length < 2) {
      setNameErr('Tên phải có ít nhất 2 ký tự, chỉ được chứa ký tự chữ và khoảng trắng')
      return false
    }
    if (!/^[\p{L}\s]+$/u.test(value)) {
      setNameErr('Tên phải có ít nhất 2 ký tự, chỉ được chứa ký tự chữ và khoảng trắng')
      return false
    }
    setNameErr('')
    return true
  }

  const validateAge = (value: number | null) => {
    if (value === null || Number.isNaN(value)) {
      setAgeErr('Tuổi phải là một số hợp lệ')
      return false
    }
    if (value <= 0 || !Number.isInteger(value)) {
      setAgeErr('Tuổi phải là số nguyên dương')
      return false
    }
    setAgeErr('')
    return true
  }

  const handleContinue = () => {
    if (validateName(name)) {
      setHasContinued(true)
      setResult('')
    } else {
      setHasContinued(false)
      setResult('')
    }
  }

  const moveCalculateButton = () => {
    const area = buttonAreaRef.current
    const button = calculateButtonRef.current
    if (!area || !button) {
      return
    }
    const areaRect = area.getBoundingClientRect()
    const buttonRect = button.getBoundingClientRect()
    const maxLeft = Math.max(0, areaRect.width - buttonRect.width)
    const maxTop = Math.max(0, areaRect.height - buttonRect.height)
    const left = Math.floor(Math.random() * (maxLeft + 1))
    const top = Math.floor(Math.random() * (maxTop + 1))
    setButtonPos({ left, top })
    const nameOk = validateName(name)
    const ageOk = validateAge(age)
    if (taiAnswer === 'co' && nameOk && ageOk) {
      if (isNgocName(name)) {
        setResult(`${age} cái con khi, 22 tuổi cơ`)
      } else if (isTaiName(name)) {
        setResult('Tài đẹp trai')
      } else {
        setResult(`${name} ${age} tuổi.`)
      }
    } else {
      setResult('')
    }
  }
  return (
    <div className="App container mx-auto p-4 relative">
      <h1 className="text-2xl font-bold mb-4">Web tính tuổi thông <span className="text-gray-400" >Minh</span></h1>
      <div className="mb-4 result text-green-600">{result}</div>
      <div className="mb-4 err text-red-500">{nameErr || ageErr}</div>

        <div className="flex items-center text-center content-center justify-center mb-4">
                <input
                type="text"
                className="border p-2 rounded w-full"
                placeholder='Nhập tên để tiếp tục'
                value={name}
                onChange={(e) => {
                  const next = e.target.value
                  setName(next)
                  const ok = validateName(next)
                  if (!ok) {
                    setHasContinued(false)
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleContinue()
                  }
                }}
                />
              <button 
                className="bg-blue-500 text-white w-30 border p-2 rounded hover:bg-blue-600 hover:cursor-pointer"
                onClick={handleContinue}>
                Tiếp tục
              </button>
        </div>
        {
          hasContinued && 
          <div>
            <input
              type="number"
              className="border p-2 rounded w-full"
              placeholder='Nhập số tuổi để tính tuổi'
              value={age || ''}
              onChange={(e) => {
                const next = e.target.value === '' ? null : Number(e.target.value)
                setAge(next)
                validateAge(next)
              }}
            />

            <div className="mt-3">
              <p className="mb-2 font-medium">Tài có đẹp trai không?</p>
              <label className="mr-4 inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="tai-handsome"
                  checked={taiAnswer === 'co'}
                  onChange={() => setTaiAnswer('co')}
                />
                Có
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="tai-handsome"
                  checked={taiAnswer === 'ko'}
                  onChange={() => setTaiAnswer('ko')}
                />
                Kó
              </label>
            </div>

              <div ref={buttonAreaRef} className="relative mt-3 h-16">
                <button 
                  ref={calculateButtonRef}
                  className="absolute bg-blue-500 text-white py-2 rounded hover:bg-blue-600 hover:cursor-pointer w-30"
                  style={{ left: buttonPos.left, top: buttonPos.top }}
                  onClick={moveCalculateButton}
                >
                  Tính tuổi
                </button>
              </div>
          </div>
          
        }
    </div>
  )
}

export default App

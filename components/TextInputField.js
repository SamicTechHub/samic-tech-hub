import React, { useState } from 'react'
import { EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons'
import style from "../styles/component.module.css"

function TextInputField({inputLabel: label, placeholder, type, value, checked, onchange, showToggle}) {
  const [visible, setVisible] = useState(false)

  if (showToggle) {
    return (
      <div className={style.inputGroup}>
        <label>{label}</label>
        <div className={style.passwordWrapper}>
          <input value={value} onChange={onchange} placeholder={placeholder} type={visible ? "text" : type} />
          <button
            type="button"
            className={style.eyeToggle}
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Hide password" : "Show password"}
          >
            {visible ? <EyeOutlined /> : <EyeInvisibleOutlined />}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={style.inputGroup}>
        <label>{label}</label>
        <input value={value} onChange={onchange} checked={checked} placeholder={placeholder} type={type} />
    </div>
  )
}

export default TextInputField
import React from 'react'

const button = ({children, className}) => {
  return (
    <button className={`border py-2 px-4 rounded-md ${className}`}>
        {children}
    </button>
  )
}

export default button

import React from 'react'

export default function ProtectRoute(props) {
    const isLogin = localStorage.getItem("token");
    if(isLogin){
        return props.children;
    }
  return (
    <div>
      <h1>Please login first</h1>
    </div>
  )
}

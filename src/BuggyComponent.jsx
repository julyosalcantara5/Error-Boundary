import React from 'react'

export default function BuggyComponent({crash}){
    if (crash){
        throw new Error("Component Crashed Intentionally!");
    }

    return <h3>Component Loaded Successfully</h3>
}

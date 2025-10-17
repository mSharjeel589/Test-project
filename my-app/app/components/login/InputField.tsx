import React, { ChangeEventHandler, HTMLInputTypeAttribute } from 'react'

export default function Input({ title, type, placeholder, value, onChange }: {
    title: string,
    type: HTMLInputTypeAttribute | undefined,
    placeholder: string,
    value: string,
    onChange: ChangeEventHandler<HTMLInputElement>
}) {

    return (
        <div className='grid w-full'>
            <label className='text-sm font-medium text-gray-900 dark:text-black'>
                {title}
            </label>
            <input
                className='bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500'
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
        </div>
    )
}
    import React from 'react'
    import Chat from '@/components/Chat'
    import Upload from '@/components/Upload'
    const page = () => {
    return (
        <div className='grid grid-cols-2 overflow-hidden max-h-screen'>
            <div className='upload-section col-span-1 overflow-hidden'>
                <Upload/>
            </div>
            <div className='chat-section col-span-1 overflow-hidden'>
                <Chat/>
            </div>
        </div>
    )
    }

    export default page

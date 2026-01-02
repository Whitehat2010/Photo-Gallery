import React, { use, useEffect, useEffectEvent, useState } from 'react'
import Page1 from './pages/page1'
import axios from 'axios'
import { ArrowRight } from 'lucide-react'
import { ArrowLeft } from 'lucide-react'

const App = () => {
    const [UserData, setUserData] = useState([]);
    const [Pagination, setPagination] = useState(1);
    const [loding, setloding] = useState(true);
    useEffect(() => {
        async function work() {
            await GettingPhotos();
        }
        work();
        setTimeout(() => {
            setloding(false);
        }, 2000)

    }, [Pagination])

    async function GettingPhotos() {
        const tt = await axios.get(`https://picsum.photos/v2/list?page=${Pagination}&limit=30`)
        let ff = tt.data;
        let arr = [];
        ff.map((e) => {
            arr.push(e);

        })
        setUserData(arr);

    }

    return (
        <>


            <div className='flex flex-wrap gap-3 justify-evenly pt-4'>
                {

                    // UserData.map((e, idx) => {
                    //     return <Page1 ii={e.download_url} key={idx} author={e.author} />
                    // })
                    loding ? (
                        <div className="flex justify-center items-center h-[60vh]">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <div className="flex flex-wrap gap-3 justify-evenly pt-4">
                            {UserData.map((e, idx) => {

                                return <Page1
                                    ii={e.download_url}
                                    key={idx}
                                    author={e.author}
                                    offcial={e.url}
                                />
                            })}
                        </div>
                    )
                }

            </div>
            <div className='flex justify-center items-center gap-2 mt-4 pb-4 '>
                <button onClick={() => {
                    let newPagination = Pagination - 1;
                    setloding(true)

                    setPagination(newPagination)
                }} className='p-1 bg-white rounded-[3px] text-black'><ArrowLeft /></button>
                <button onClick={() => {

                }}>Page {Pagination}</button>
                <button onClick={() => {
                    let newPagination = Pagination + 1;
                    setloding(true)
                    setPagination(newPagination)
                }} className='p-1 bg-white rounded-[3px] text-black'><ArrowRight /></button>
            </div>
        </>
    )
}

export default App

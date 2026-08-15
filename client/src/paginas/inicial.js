import React from 'react'
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
    const [ListofPosts, setListOfPosts] = useState([

    ]);
    let navigate = useNavigate()
    useEffect(() => {

        axios.get("http://localhost:3000/posts").then((response) => {
            setListOfPosts(response.data);
        })
    }, []);
    return (
        <div>
            {ListofPosts.map((value, key) => {
                return (
                    <div className="post" onClick={() => { navigate(`/post/${value.id}`) }}>
                        <div className="title">{value.Titulo}</div>
                        <div className="body">{value.Descricao}</div>
                        <div className="footer">{value.NomeUsuario}</div>
                    </div>
                );
            })}

        </div>

    )
}

export default Home
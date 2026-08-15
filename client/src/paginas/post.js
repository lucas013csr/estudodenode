import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';


function Post() {
    let { id } = useParams();
    const [postObject, setPostObject] = useState({});

    useEffect(() => {
        axios.get(`http://localhost:3000/posts/IdPost/${id}`).then((response) => {
            setPostObject(response.data);
        })
    }, [id]);
    return (
        <div className="postPage">
            <div className="leftSide">
                <div className="post" id="individual">
                <div className="title">{postObject.Titulo}</div>
                <div className="postText">{postObject.Descricao}</div>
                 <div className="footer">{postObject.NomeUsuario}</div>
            </div>
            </div>
            <div className="rightSide">Seção de comentarios</div>
        </div>
    );
}

export default Post;
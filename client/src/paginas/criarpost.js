import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


function CriarPost() {
    let navigate = useNavigate();

    const ValorInicial = {
        Titulo: '',
        Descricao: '',
        NomeUsuario: '',


    };

    const ValidacaoSchema = Yup.object().shape({
        Titulo: Yup.string().required(),
        Descricao: Yup.string().required(),
        NomeUsuario: Yup.string().min(3).max(15).required() 
    });

    const Validacao = (data) => {
        axios.post("http://localhost:3000/posts", data).then((response) => {
            navigate('/');
        })
    };

    
    return (
        <div className="criarpost-page">
            <Formik initialValues={ValorInicial} onSubmit={Validacao} validationSchema={ValidacaoSchema}>
                <Form className="criarpost-container">
                    <label>titulo:</label>
                    <ErrorMessage name='Titulo' component='span'/>
                    <Field className='inputCriarPost'
                        name='Titulo'
                        placeholder='titulo do post' />
                    <label>Descricao:</label>
                    <ErrorMessage name='Descricao' component='span'/>
                    <Field className='inputCriarPost'
                        name='Descricao'
                        placeholder='descricao do post' />
                    <label>NomeUsuario:</label>
                    <ErrorMessage name='NomeUsuario' component='span'/> 
                    <Field className='inputCriarPost'
                        name='NomeUsuario'
                        placeholder='nome do usuario' />

                    <button type='submit'>Criar Post</button>
                </Form>
            </Formik>
        </div>
    );
}
export default CriarPost; 
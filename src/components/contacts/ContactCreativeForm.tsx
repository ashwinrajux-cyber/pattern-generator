
"use client"
import React from 'react';

const ContactCreativeForm = () => {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Handle form submission logic here
    };

    return (
        <div id="contact-form-area" className="contact-creative-form-area pb-120" style={{ backgroundColor: '#000' }}>
            <div className="container container-1230">
                <div className="contact-creative-wrapper p-60" style={{ backgroundColor: '#111', borderRadius: '10px', padding: '60px' }}>
                    <div className="row">
                        <div className="col-lg-5 mb-40 mb-lg-0">
                            <div className="contact-creative-info">
                                <h2 className="text-white fs-50 mb-30" style={{ fontWeight: 600, lineHeight: 1.2 }}>
                                    WE{`'D`} LOVE TO <br />
                                    HEAR FROM <br />
                                    YOU.
                                </h2>
                                <p className="text-white opacity-50 mb-0">
                                    WE{`'D`} LOVE TO HEAR <br />
                                    FROM YOU.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-md-12 mb-30">
                                        <div className="contact-input-group">
                                            <label className="text-white mb-10" style={{ opacity: 0.7 }}>Enter Your Full Name</label>
                                            <input
                                                type="text"
                                                className="w-100 text-white"
                                                style={{
                                                    backgroundColor: 'transparent',
                                                    border: 'none',
                                                    borderBottom: '1px solid rgba(255,255,255,0.7)',
                                                    borderRadius: '0',
                                                    padding: '10px 0',
                                                    outline: 'none',
                                                    color: '#fff'
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-12 mb-30">
                                        <div className="contact-input-group">
                                            <label className="text-white mb-10" style={{ opacity: 0.7 }}>Email</label>
                                            <input
                                                type="email"
                                                className="w-100 text-white"
                                                style={{
                                                    backgroundColor: 'transparent',
                                                    border: 'none',
                                                    borderBottom: '1px solid rgba(255,255,255,0.7)',
                                                    borderRadius: '0',
                                                    padding: '10px 0',
                                                    outline: 'none',
                                                    color: '#fff'
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-12 mb-30">
                                        <div className="contact-input-group">
                                            <label className="text-white mb-10" style={{ opacity: 0.7 }}>Phone</label>
                                            <div className="d-flex align-items-center" style={{
                                                borderBottom: '1px solid rgba(255,255,255,0.7)',
                                                padding: '5px 0',
                                            }}>
                                                <select className="bg-transparent text-white border-0" style={{ outline: 'none', minWidth: '60px', backgroundColor: '#111', color: '#fff', cursor: 'pointer' }}>
                                                    <option>+91</option>
                                                    <option>+1</option>
                                                    <option>+44</option>
                                                </select>
                                                <div style={{ width: '1px', height: '20px', backgroundColor: 'rgba(255,255,255,0.7)', margin: '0 15px' }}></div>
                                                <input
                                                    type="text"
                                                    className="w-100 bg-transparent text-white"
                                                    style={{ border: 'none', outline: 'none', padding: '5px' }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-12 mb-30">
                                        <div className="contact-input-group">
                                            <label className="text-white mb-10" style={{ opacity: 0.7 }}>Company</label>
                                            <input
                                                type="text"
                                                className="w-100 text-white"
                                                style={{
                                                    backgroundColor: 'transparent',
                                                    border: 'none',
                                                    borderBottom: '1px solid rgba(255,255,255,0.7)',
                                                    borderRadius: '0',
                                                    padding: '10px 0',
                                                    outline: 'none',
                                                    color: '#fff'
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-12 mb-40">
                                        <div className="contact-input-group">
                                            <label className="text-white mb-10" style={{ opacity: 0.7 }}>Give us a brief about your company</label>
                                            <textarea
                                                className="w-100 text-white"
                                                style={{
                                                    backgroundColor: 'transparent',
                                                    border: 'none',
                                                    borderBottom: '1px solid rgba(255,255,255,0.7)',
                                                    borderRadius: '0',
                                                    padding: '10px 0',
                                                    outline: 'none',
                                                    minHeight: '120px',
                                                    resize: 'none',
                                                    color: '#fff'
                                                }}
                                            ></textarea>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <button
                                            type="submit"
                                            className="w-100 text-white fw-bold"
                                            style={{
                                                backgroundColor: '#11B7DA',
                                                border: 'none',
                                                padding: '18px',
                                                borderRadius: '10px',
                                                cursor: 'pointer',
                                                fontSize: '16px'
                                            }}
                                        >
                                            Submit
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactCreativeForm;

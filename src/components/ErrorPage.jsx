import React from 'react';
import { NavLink } from 'react-router';

const ErrorPage = () => {
                return (
                  <div className="">
                    <div className="flex justify-center items-center mt-20">
                      <img
                        src="https://i.ibb.co.com/Pzw0vJ1v/error-page-not-found-vector.jpg"
                        alt=""
                      />
                    </div>
                    <div className=" flex items-center justify-center mt-3">
                      <NavLink to="/">
                        {" "}
                        <button className="btn  btn-primary">
                          Back to Home
                        </button>
                      </NavLink>
                    </div>
                  </div>
                );
};

export default ErrorPage;
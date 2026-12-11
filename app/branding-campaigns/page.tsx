import Image from "next/image";
import Header from "@/components/header";
import Navbar from "@/components/navbar";
// import Projects from "@/components/projects";
// import Footer from "@/components/footer";
import Link from "next/link";


export default function WebAppPage() {
  return (

    <div className="min-h-screen items-center justify-center 
          bg-[#7BA1BC] bg-linear-to-b from-[#7BA1BC] via-[#8bbbdd] to-[#6C9ABA] 
          font-minion text-[#233551] w-full ">
          
        <div className="justify-center items-center h-1/2 flex-col md:w-200 lg:w-250 xl:w-350 2xl:w-370
                      mx-auto ">
          <Header />
          <Navbar />
            <div>
                <div className="bg-[#FFFFFF]  p-10 pb-20">
                  <div>
                    <div className=" p-2">
                        <h2 className=" font-black pb-1 text-center">
                        SARGA.CO (Indonesia’s Horse Racing)
                        </h2>  
                        <h1 className="text-center text-sm md:text-sm lg:text-sm">
                        Visual Identity Exploration & Event Design Support
                        </h1>  
                        
                            <div className="text-[#233551]">

                              {/* Project Title */}
                              

                              {/* Project Overview */}
                              <div className="mt-8">
                                <h2 className="text-lg md:text-base underline">
                                  Project Overview
                                </h2>

                                <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">

                                  <div>
                                    <p className="text-[#6B7280]">Role</p>
                                    <p className="mt-1">Graphic Design Intern</p>
                                  </div>

                                  <div>
                                    <p className="text-[#6B7280]">Duration</p>
                                    <p className="mt-1">February – August 2026</p>
                                  </div>

                                  <div>
                                    <p className="text-[#6B7280]">Tools</p>
                                    <p className="mt-1">Adobe Illustrator, Adobe Photoshop</p>
                                  </div>

                                  <div>
                                    <p className="text-[#6B7280]">Type</p>
                                    <p className="mt-1">
                                      Branding / Event Design / Visual Communication
                                    </p>
                                  </div>

                                </div> 
                              </div>

                              {/* Description */}
                              <div className="mt-10">
                                <p className="text-sm md:text-base leading-relaxed">
                                  SARGA.CO is an Indonesian sports and entertainment company building professional sporting experiences across equestrian and motorsport. Beginning with the development of professional horse racing in Indonesia, the company has since expanded into motorsport through SARGA MOTORSPORT. During my internship, I worked across branding, event design, promotional materials, and visual communication for its growing portfolio of sporting initiatives.
                                </p>
                              </div>
                            </div>

                              <li className=" text-sm md:text-base list-inside my-8 leading-relaxed">Concept Proposals - Key Visual for Indonesia’s Horse Racing. <br></br>
                              Developed as one of several internal design concepts during my internship at SARGA.CO  (Final campaigns used a different direction selected by the lead designer).
                              </li>
                              <div className=" justify-center ">
                                  <div className="h-full max-w-full mb-4">
                                    <Image
                                      src="/images/KV-IHR-Paku-Alam-2026.png"
                                      alt="Indonesia Horse Racing Paku Alam landscape key visual"
                                      width={1921}
                                      height={1081}
                                      className="w-auto h-full object-contain "
                                    />
                                  </div>
                                  <div className="h-full max-w-full">
                                    <Image
                                      src="/images/KV-IHR-KEJURNAS-1-INDONESIA-DERBY.png"
                                      alt="Indonesia Horse Racing Paku Alam landscape key visual"
                                      width={1921}
                                      height={1081}
                                      className="w-auto h-full object-contain "
                                    />
                                  </div>
                              </div>
          
                        <div className="flex flex-col gap-8">
                      {/* Logo Concept */}
                      <li className="list-inside pt-5 ">
                          <span className="font-semibold">Sarga Media - Logo Concept</span>
                          <br />
                          Developed as one of several logo design concepts for SARGA.CO’s upcoming
                          media branch at the time. (Final design used a different direction selected
                          by the lead designer).
                          <div className="lg:flex justify-center items-center w-3/5 mx-auto gap-4 pt-4">
                            <div>
                                <Image
                                src="/images/Asset-11.png"
                                alt="Sarga Media logo concept"
                                width={746}
                                height={475}
                                className=" h-auto"
                                />
                            </div>
                            <div className="pt-4">
                                <Image
                                src="/images/Asset-10.png"
                                alt="Sarga Media logo concept variations"
                                width={877}
                                height={299}
                                className=" h-auto"
                                />
                            </div>
                          </div>
                      </li>
                      {/* Venues + Tech */}
                      <li className="list-inside pt-5">
                          <span className="font-semibold">Sarga Media - Logo Concept</span>
                          <br />
                          Developed as one of several logo design concepts for SARGA.CO’s upcoming
                          media branch at the time. (Final design used a different direction selected
                          by the lead designer).
                          <div className="lg:flex justify-center items-center w-3/5 mx-auto gap-4 mt-16 ">
                            <div>
                                <Image
                                src="/images/SARGA-VENUES.png"
                                alt="Sarga Venues logo"
                                width={2000}
                                height={514}
                                className="h-auto"
                                />
                            </div>
                            <div className="pt-4 lg:pt-0">
                                <Image
                                src="/images/SARGA-TECH.png"
                                alt="Sarga Tech logo"
                                width={1904}
                                height={249}
                                className="h-auto"
                                />
                            </div>
                          </div>
                      </li>

                      <li className=" text-sm md:text-base list-inside my-8 leading-relaxed">Concept Proposals - Key Visual for Indonesia’s Horse Racing. <br></br>
                              Developed as one of several internal design concepts during my internship at SARGA.CO  (Final campaigns used a different direction selected by the lead designer).
                              </li>
                              <div className=" justify-center ">
                                  <div className="h-full max-w-full mb-4">
                                    <Image
                                      src="/images/Tabel-Race.png"
                                      alt="Indonesia Horse Racing Paku Alam landscape key visual"
                                      width={1921}
                                      height={1081}
                                      className="w-auto h-full object-contain "
                                    />
                                  </div>
                              </div>

                      
                      </div>
          
                    </div>
                  </div>
                </div>
            </div>
              </div>
        </div>


  );
}
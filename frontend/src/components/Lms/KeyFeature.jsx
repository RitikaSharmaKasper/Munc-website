import React from "react";
import One from "../../assets/HrmsImg/BigImg/One.png";
import Two from "../../assets/HrmsImg/BigImg/Two.png";
import { BsPerson } from "react-icons/bs";
import { BsFillPersonVcardFill } from "react-icons/bs";
import { IoDocumentOutline } from "react-icons/io5";
import { RxCountdownTimer } from "react-icons/rx";
import { LiaDesktopSolid } from "react-icons/lia";
import { FaRegCreditCard } from "react-icons/fa";

const KeyFeature = () => {

    return (
        <div style={{ width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 65, display: 'inline-flex' }}>
            <div style={{ alignSelf: 'stretch', textAlign: 'center', color: '#004CAF', fontSize: 52, fontFamily: 'Public Sans', fontWeight: '700', wordWrap: 'break-word' }}>Key Features</div>

            <div style={{ width: 1356, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 24, display: 'flex' }}>

                {/* 1st row */}
                <div style={{ alignSelf: 'stretch', height: 425, padding: 24, background: '#FCFEFF', boxShadow: '0px 0px 4px rgba(0, 0, 0, 0.01)', borderRadius: 24, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex' }}>
                    <div style={{ width: 598, alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 24, display: 'inline-flex' }}>
                        <div style={{ paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, borderRadius: 33, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', justifyContent: 'center', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                            <div style={{ color: '#0079FE', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.32, wordWrap: 'break-word' }}>Feature 1</div>
                        </div>
                        <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 16, display: 'flex' }}>
                            <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 24, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.48, wordWrap: 'break-word' }}>Lead Capture from Multiple Sources</div>
                            <div style={{ width: 387, color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Bring all your leads together — from websites, social media, chat, campaigns, and forms.</div>
                        </div>
                    </div>
                    <div style={{ width: 585, height: 210, paddingTop: 25, paddingBottom: 26, paddingLeft: 33, paddingRight: 33, background: '#FAFBFB', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'inline-flex' }}>
                        <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'inline-flex' }}>
                            <div style={{ width: 301, height: 134, paddingTop: 21, paddingBottom: 21, paddingLeft: 16, paddingRight: 32, background: 'white', borderRadius: 12, outline: '1px #EFF1F3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'inline-flex' }}>
                                <div style={{ width: 253, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 16, display: 'flex' }}>
                                    <div style={{ alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 6, display: 'inline-flex' }}>
                                        <div style={{ width: 16, height: 16, padding: 4, background: '#F4F7FE', borderRadius: 4, justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                                            <div style={{ width: 8, height: 8, background: '#9AB6F5', borderRadius: 9999 }} />
                                        </div>
                                        <div style={{ color: 'var(--Black, #363636)', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.32, wordWrap: 'break-word' }}>Lead Sources</div>
                                    </div>
                                    <div style={{ alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 7, display: 'inline-flex' }}>
                                        <div style={{ width: 118, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 6, display: 'inline-flex' }}>
                                            <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                                <div style={{ width: 16, height: 16, background: '#F4F7FE', borderRadius: 4, border: '1px #9AB6F5 solid' }} />
                                                <div style={{ color: 'var(--Black, #363636)', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.24, wordWrap: 'break-word' }}>Website Form</div>
                                            </div>
                                            <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                                <div style={{ width: 16, height: 16, background: '#F4F7FE', borderRadius: 4, border: '1px #9AB6F5 solid' }} />
                                                <div style={{ color: 'var(--Black, #363636)', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.24, wordWrap: 'break-word' }}>Social Media</div>
                                            </div>
                                            <div style={{ alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                                <div style={{ width: 16, height: 16, background: '#F4F7FE', borderRadius: 4, border: '1px #9AB6F5 solid' }} />
                                                <div style={{ color: 'var(--Black, #363636)', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.24, wordWrap: 'break-word' }}>Email Campaign</div>
                                            </div>
                                        </div>
                                        <div style={{ width: 128, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 14, display: 'inline-flex' }}>
                                            <div style={{ alignSelf: 'stretch', height: 8, paddingRight: 65, background: '#D8E2FA', borderRadius: 13, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                                                <div style={{ width: 63, height: 8, background: '#9AB6F5', borderRadius: 13 }} />
                                            </div>
                                            <div style={{ alignSelf: 'stretch', height: 8, paddingRight: 32, background: '#D8E2FA', borderRadius: 13, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', height: 8, background: '#9AB6F5', borderRadius: 13 }} />
                                            </div>
                                            <div style={{ alignSelf: 'stretch', height: 8, paddingRight: 57, background: '#D8E2FA', borderRadius: 13, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', height: 8, background: '#9AB6F5', borderRadius: 13 }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div style={{ width: 198, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 5, display: 'inline-flex' }}>
                                <div style={{ alignSelf: 'stretch', height: 80, paddingTop: 11, paddingBottom: 11, paddingLeft: 11, paddingRight: 8, background: 'white', borderRadius: 19, outline: '1px #EFF1F3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                                    <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                        <div style={{ width: 48, height: 48, paddingLeft: 13, paddingRight: 13, paddingTop: 16, paddingBottom: 16, background: '#DEE8FC', borderRadius: 24, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                            <div style={{ color: '#2463EB', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.32, wordWrap: 'break-word' }}>RS</div>
                                        </div>
                                        <div style={{ width: 73, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 4, display: 'inline-flex' }}>
                                            <div style={{ alignSelf: 'stretch', color: 'var(--Black, #363636)', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.32, wordWrap: 'break-word' }}>Rahul S.</div>
                                            <div style={{ alignSelf: 'stretch', paddingLeft: 4, paddingRight: 4, paddingTop: 4, paddingBottom: 4, background: '#DEE8FC', borderRadius: 25, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                                <div style={{ color: '#2463EB', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.24, wordWrap: 'break-word' }}>New Lead</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ alignSelf: 'stretch', height: 80, paddingTop: 11, paddingBottom: 11, paddingLeft: 11, paddingRight: 8, background: 'white', borderRadius: 19, outline: '1px #EFF1F3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                                    <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                        <div style={{ width: 48, height: 48, paddingLeft: 13, paddingRight: 13, paddingTop: 16, paddingBottom: 16, background: '#FDECCE', borderRadius: 24, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                            <div style={{ color: '#F5A212', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.32, wordWrap: 'break-word' }}>RS</div>
                                        </div>
                                        <div style={{ width: 73, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 4, display: 'inline-flex' }}>
                                            <div style={{ alignSelf: 'stretch', color: 'var(--Black, #363636)', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.32, wordWrap: 'break-word' }}>Priya A.</div>
                                            <div style={{ alignSelf: 'stretch', paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: '#D1FAE5', borderRadius: 25, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                                <div style={{ color: '#10805F', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.24, wordWrap: 'break-word' }}>Qualified</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2nd row */}
                <div style={{ alignSelf: 'stretch', height: 425, justifyContent: 'flex-start', alignItems: 'center', gap: 24, display: 'inline-flex' }}>

                    {/* 1st box */}
                    <div style={{ width: 436, alignSelf: 'stretch', padding: 24, position: 'relative', background: '#FCFEFF', boxShadow: '0px 0px 4px rgba(0, 0, 0, 0.01)', borderRadius: 24, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex' }}>
                        <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 24, display: 'flex' }}>
                            <div style={{ paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, borderRadius: 33, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', justifyContent: 'center', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                <div style={{ color: '#0079FE', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.32, wordWrap: 'break-word' }}>Feature 2</div>
                            </div>
                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 16, display: 'flex' }}>
                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 24, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.48, wordWrap: 'break-word' }}>Lead Assignment &amp; Tracking</div>
                                <div style={{ width: 387, color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Distribute leads instantly to your sales reps based on region, expertise, or workload.</div>
                            </div>
                        </div>
                        <div style={{ width: 388, height: 230, padding: 24, left: 24, top: 180, position: 'absolute', background: '#FAFBFB', borderRadius: 12, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                            <div style={{ alignSelf: 'stretch', height: 185, padding: 16, background: 'white', borderRadius: 16, outline: '1px #EFF1F3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 12, display: 'flex' }}>
                                <div style={{ alignSelf: 'stretch', justifyContent: 'space-between', alignItems: 'flex-start', display: 'inline-flex' }}>
                                    <div style={{ color: 'var(--Black, #363636)', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.28, wordWrap: 'break-word' }}>Auto Assignment</div>
                                    <div style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: '#D1FAE5', borderRadius: 25, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex' }}>
                                        <div style={{ color: '#067A59', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.24, wordWrap: 'break-word' }}>Active</div>
                                    </div>
                                </div>
                                <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex' }}>
                                    <div style={{ alignSelf: 'stretch', paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: 'white', borderBottom: '1px #F5F5F7 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex' }}>
                                        <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 11, display: 'flex' }}>
                                            <div style={{ width: 24, height: 20, paddingLeft: 13, paddingRight: 13, paddingTop: 16, paddingBottom: 16, background: '#DEE8FC', borderRadius: 24, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                                <div style={{ color: '#2463EB', fontSize: 8, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.16, wordWrap: 'break-word' }}>RS</div>
                                            </div>
                                            <div style={{ width: 113, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 4, display: 'inline-flex' }}>
                                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Team North</div>
                                            </div>
                                        </div>
                                        <div style={{ justifyContent: 'flex-end', alignItems: 'center', gap: 8, display: 'flex' }}>
                                            <div style={{ color: '#64748B', fontSize: 8, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.16, wordWrap: 'break-word' }}>12 lead</div>
                                            <div style={{ width: 74, height: 8, paddingRight: 65, background: '#D8E2FA', borderRadius: 13, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'inline-flex' }}>
                                                <div style={{ width: 63, height: 8, background: '#9AB6F5', borderRadius: 13 }} />
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ alignSelf: 'stretch', paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: 'white', borderBottom: '1px #F5F5F7 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex' }}>
                                        <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 11, display: 'flex' }}>
                                            <div style={{ width: 24, height: 24, paddingLeft: 13, paddingRight: 13, paddingTop: 16, paddingBottom: 16, background: '#BBECD6', borderRadius: 24, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                                <div style={{ color: '#1D8868', fontSize: 8, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.16, wordWrap: 'break-word' }}>RS</div>
                                            </div>
                                            <div style={{ width: 113, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 4, display: 'inline-flex' }}>
                                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Team South</div>
                                            </div>
                                        </div>
                                        <div style={{ justifyContent: 'flex-end', alignItems: 'center', gap: 8, display: 'flex' }}>
                                            <div style={{ color: '#64748B', fontSize: 8, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.16, wordWrap: 'break-word' }}>8 lead</div>
                                            <div style={{ width: 74, height: 8, paddingRight: 65, background: '#D8E2FA', borderRadius: 13, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'inline-flex' }}>
                                                <div style={{ width: 63, height: 8, background: '#9AB6F5', borderRadius: 13 }} />
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ alignSelf: 'stretch', paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: 'white', borderRadius: 16, justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex' }}>
                                        <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 11, display: 'flex' }}>
                                            <div style={{ width: 24, height: 24, paddingLeft: 13, paddingRight: 13, paddingTop: 16, paddingBottom: 16, background: '#FEF3C7', borderRadius: 24, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                                <div style={{ color: '#B85C14', fontSize: 8, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.16, wordWrap: 'break-word' }}>RS</div>
                                            </div>
                                            <div style={{ width: 113, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 4, display: 'inline-flex' }}>
                                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Team West</div>
                                            </div>
                                        </div>
                                        <div style={{ justifyContent: 'flex-end', alignItems: 'center', gap: 8, display: 'flex' }}>
                                            <div style={{ color: '#64748B', fontSize: 8, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.16, wordWrap: 'break-word' }}>15 lead</div>
                                            <div style={{ width: 74, height: 8, paddingRight: 65, background: '#D8E2FA', borderRadius: 13, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'inline-flex' }}>
                                                <div style={{ width: 63, height: 8, background: '#9AB6F5', borderRadius: 13 }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2nd box */}
                    <div style={{ width: 436, alignSelf: 'stretch', padding: 24, position: 'relative', background: '#FCFEFF', boxShadow: '0px 0px 4px rgba(0, 0, 0, 0.01)', borderRadius: 24, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex' }}>
                        <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 24, display: 'flex' }}>
                            <div style={{ paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, borderRadius: 33, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', justifyContent: 'center', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                <div style={{ color: '#0079FE', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.32, wordWrap: 'break-word' }}>Feature 3</div>
                            </div>
                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 16, display: 'flex' }}>
                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 24, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.48, wordWrap: 'break-word' }}>Pipeline Management</div>
                                <div style={{ width: 387, color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Visualize your entire sales process with an easy-to-understand pipeline.</div>
                            </div>
                        </div>
                        <div style={{ width: 388, height: 210, padding: 24, left: 24, top: 177, position: 'absolute', background: '#FAFBFB', borderRadius: 12, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                            <div style={{ alignSelf: 'stretch', height: 170, padding: 16, background: 'white', borderRadius: 12, outline: '1px #EFF1F3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                                <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                    <div style={{ alignSelf: 'stretch', color: 'var(--Black, #363636)', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.28, wordWrap: 'break-word' }}>Sales Pipeline</div>
                                    <div style={{ alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'flex-end', gap: 12, display: 'inline-flex' }}>
                                        <div style={{ flex: '1 1 0', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                            <div style={{ alignSelf: 'stretch', textAlign: 'center', color: 'var(--Black, #363636)', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.24, wordWrap: 'break-word' }}>24</div>
                                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', height: 53, background: '#60A5FA', borderRadius: 12 }} />
                                                <div style={{ alignSelf: 'stretch', textAlign: 'center', color: '#64748B', fontSize: 10, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.20, wordWrap: 'break-word' }}>New</div>
                                            </div>
                                        </div>
                                        <div style={{ flex: '1 1 0', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                            <div style={{ alignSelf: 'stretch', textAlign: 'center', color: 'var(--Black, #363636)', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.24, wordWrap: 'break-word' }}>18</div>
                                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', height: 34, background: '#38BDF8', borderRadius: 12 }} />
                                                <div style={{ alignSelf: 'stretch', textAlign: 'center', color: '#64748B', fontSize: 10, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.20, wordWrap: 'break-word' }}>Contacted</div>
                                            </div>
                                        </div>
                                        <div style={{ flex: '1 1 0', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                            <div style={{ alignSelf: 'stretch', textAlign: 'center', color: 'var(--Black, #363636)', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.24, wordWrap: 'break-word' }}>12</div>
                                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', height: 29, background: '#FBBF24', borderRadius: 12 }} />
                                                <div style={{ alignSelf: 'stretch', textAlign: 'center', color: '#64748B', fontSize: 10, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.20, wordWrap: 'break-word' }}>Contacted</div>
                                            </div>
                                        </div>
                                        <div style={{ flex: '1 1 0', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                            <div style={{ alignSelf: 'stretch', textAlign: 'center', color: 'var(--Black, #363636)', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.24, wordWrap: 'break-word' }}>6</div>
                                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', height: 19, background: '#34D399', borderRadius: 12 }} />
                                                <div style={{ alignSelf: 'stretch', textAlign: 'center', color: '#64748B', fontSize: 10, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.20, wordWrap: 'break-word' }}>Contacted</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3rd box */}
                    <div style={{ width: 436, alignSelf: 'stretch', padding: 24, position: 'relative', background: '#FCFEFF', boxShadow: '0px 0px 4px rgba(0, 0, 0, 0.01)', borderRadius: 24, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex' }}>
                        <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 24, display: 'flex' }}>
                            <div style={{ paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, borderRadius: 33, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', justifyContent: 'center', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                <div style={{ color: '#0079FE', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.32, wordWrap: 'break-word' }}>Feature 4</div>
                            </div>
                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 16, display: 'flex' }}>
                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 24, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.48, wordWrap: 'break-word' }}>Follow-Up Reminders</div>
                                <div style={{ width: 387, color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Never let an opportunity slip through the cracks.</div>
                            </div>
                        </div>
                        <div style={{ width: 388, height: 230, padding: 24, left: 24, top: 177, position: 'absolute', background: '#FAFBFB', borderRadius: 12, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                            <div style={{ alignSelf: 'stretch', height: 180, padding: 16, background: 'white', borderRadius: 16, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 12, display: 'flex' }}>
                                <div style={{ alignSelf: 'stretch', color: 'var(--Black, #363636)', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.28, wordWrap: 'break-word' }}>Upcoming Follow- ups</div>
                                <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex' }}>
                                    <div style={{ alignSelf: 'stretch', paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, background: 'white', borderBottom: '1px #F5F5F7 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex' }}>
                                        <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 11, display: 'flex' }}>
                                            <div style={{ width: 8, height: 8, background: '#F59F0A', borderRadius: 9999 }} />
                                            <div style={{ width: 113, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 4, display: 'inline-flex' }}>
                                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Anil K.</div>
                                            </div>
                                        </div>
                                        <div style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: '#FEF3C7', borderRadius: 25, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex' }}>
                                            <div style={{ color: '#B4540A', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.24, wordWrap: 'break-word' }}>3 day</div>
                                        </div>
                                    </div>
                                    <div style={{ alignSelf: 'stretch', paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, background: 'white', borderBottom: '1px #F5F5F7 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex' }}>
                                        <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 11, display: 'flex' }}>
                                            <div style={{ width: 8, height: 8, background: '#F59F0A', borderRadius: 9999 }} />
                                            <div style={{ width: 113, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 4, display: 'inline-flex' }}>
                                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Meera R.</div>
                                            </div>
                                        </div>
                                        <div style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: '#DEE8FC', borderRadius: 25, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex' }}>
                                            <div style={{ color: '#2463EB', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.24, wordWrap: 'break-word' }}>Call</div>
                                        </div>
                                    </div>
                                    <div style={{ alignSelf: 'stretch', paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, background: 'white', borderRadius: 16, justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex' }}>
                                        <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 11, display: 'flex' }}>
                                            <div style={{ width: 8, height: 8, background: '#F59F0A', borderRadius: 9999 }} />
                                            <div style={{ width: 113, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 4, display: 'inline-flex' }}>
                                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Vikram J.</div>
                                            </div>
                                        </div>
                                        <div style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: '#DEE8FC', borderRadius: 25, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex' }}>
                                            <div style={{ color: '#2463EB', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.24, wordWrap: 'break-word' }}>Email</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3rd row */}
                <div style={{ alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 24, display: 'inline-flex' }}>
                    <div style={{ width: 896, height: 425, padding: 24, position: 'relative', background: '#FCFEFF', boxShadow: '0px 0px 4px rgba(0, 0, 0, 0.01)', borderRadius: 24, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'flex' }}>
                        <div style={{ flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 24, display: 'inline-flex' }}>
                            <div style={{ paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, borderRadius: 33, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', justifyContent: 'center', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                <div style={{ color: '#0079FE', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.32, wordWrap: 'break-word' }}>Feature 5</div>
                            </div>
                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 16, display: 'flex' }}>
                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 24, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.48, wordWrap: 'break-word' }}>Recruitment &amp; Onboarding</div>
                                <div style={{ width: 387, color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Smooth hiring workflows.</div>
                            </div>
                        </div>
                        <div style={{ width: 585, height: 196, paddingTop: 25, paddingBottom: 26, paddingLeft: 33, paddingRight: 33, left: 279, top: 152, position: 'absolute', background: '#FAFBFB', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'inline-flex' }}>
                            <div style={{ left: 38, top: 17, position: 'absolute', justifyContent: 'center', alignItems: 'center', gap: 20, display: 'inline-flex' }}>
                                <div style={{ width: 340, padding: 16, background: 'white', borderRadius: 16, outline: '1px #EFF1F3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 12, display: 'inline-flex' }}>
                                    <div style={{ alignSelf: 'stretch', justifyContent: 'space-between', alignItems: 'flex-start', display: 'inline-flex' }}>
                                        <div style={{ color: 'var(--Black, #363636)', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.28, wordWrap: 'break-word' }}>Applications</div>
                                        <div style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: '#D1FAE5', borderRadius: 25, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex' }}>
                                            <div style={{ color: '#067A59', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.24, wordWrap: 'break-word' }}>Active</div>
                                        </div>
                                    </div>
                                    <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex' }}>
                                        <div style={{ alignSelf: 'stretch', paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, background: 'white', borderBottom: '1px #F5F5F7 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex' }}>
                                            <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 11, display: 'flex' }}>
                                                <div style={{ width: 24, height: 24, paddingLeft: 13, paddingRight: 13, paddingTop: 16, paddingBottom: 16, background: '#BBECD6', borderRadius: 24, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                                    <div style={{ color: '#1D8868', fontSize: 8, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.16, wordWrap: 'break-word' }}>SA</div>
                                                </div>
                                                <div style={{ width: 113, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 4, display: 'inline-flex' }}>
                                                    <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.28, wordWrap: 'break-word' }}>Sanjay M.</div>
                                                    <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 10, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.20, wordWrap: 'break-word' }}>Sales Rep</div>
                                                </div>
                                            </div>
                                            <div style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: '#D1FAE5', borderRadius: 25, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex' }}>
                                                <div style={{ color: '#067A59', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.24, wordWrap: 'break-word' }}>Active</div>
                                            </div>
                                        </div>
                                        <div style={{ alignSelf: 'stretch', paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, background: 'white', borderBottom: '1px #F5F5F7 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex' }}>
                                            <div style={{ justifyContent: 'flex-start', alignItems: 'center', gap: 11, display: 'flex' }}>
                                                <div style={{ width: 24, height: 24, paddingLeft: 13, paddingRight: 13, paddingTop: 16, paddingBottom: 16, background: '#BBECD6', borderRadius: 24, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                                    <div style={{ color: '#1D8868', fontSize: 8, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.16, wordWrap: 'break-word' }}>DP</div>
                                                </div>
                                                <div style={{ width: 113, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 4, display: 'inline-flex' }}>
                                                    <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.28, wordWrap: 'break-word' }}>Divya P.</div>
                                                    <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 10, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.20, wordWrap: 'break-word' }}>Account Mgr</div>
                                                </div>
                                            </div>
                                            <div style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: '#FEF3C7', borderRadius: 25, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex' }}>
                                                <div style={{ color: '#B85C14', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.24, wordWrap: 'break-word' }}>Pending</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ height: 134, padding: 16, background: 'white', borderRadius: 12, outline: '1px #EFF1F3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex' }}>
                                    <div style={{ alignSelf: 'stretch', flex: '1 1 0', justifyContent: 'center', alignItems: 'flex-start', gap: 16, display: 'inline-flex' }}>
                                        <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 24, display: 'inline-flex' }}>
                                            <div style={{ color: 'var(--Black, #363636)', fontSize: 24, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.48, wordWrap: 'break-word' }}>87%</div>
                                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 6, display: 'flex' }}>
                                                <div style={{ color: 'var(--Black, #363636)', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.28, wordWrap: 'break-word' }}>Onboarding Rate</div>
                                                <div style={{ alignSelf: 'stretch', height: 8, paddingRight: 65, background: '#F3F4F6', borderRadius: 13, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                                                    <div style={{ width: 63, height: 8, background: '#34D399', borderRadius: 13 }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div style={{ width: 436, padding: 24, background: '#FCFEFF', boxShadow: '0px 0px 4px rgba(0, 0, 0, 0.01)', borderRadius: 24, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 40, display: 'inline-flex' }}>
                        <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 24, display: 'flex' }}>
                            <div style={{ paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8, borderRadius: 33, outline: '1px #E3E3E3 solid', outlineOffset: '-1px', justifyContent: 'center', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                <div style={{ color: '#0079FE', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.32, wordWrap: 'break-word' }}>Feature 6</div>
                            </div>
                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 16, display: 'flex' }}>
                                <div style={{ alignSelf: 'stretch', color: '#1E293B', fontSize: 24, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.48, wordWrap: 'break-word' }}>Self-Service Portal</div>
                                <div style={{ width: 387, color: '#1E293B', fontSize: 14, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.28, wordWrap: 'break-word' }}>Empower sales reps to access assigned leads, update statuses, and monitor targets directly.</div>
                            </div>
                        </div>
                        <div style={{ width: 388, height: 196, padding: 24, background: '#FAFBFB', borderRadius: 12, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                            <div style={{ alignSelf: 'stretch', height: 145, padding: 16, background: 'white', borderRadius: 12, outline: '1px #EFF1F3 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                                <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                    <div style={{ alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'center', gap: 6, display: 'inline-flex' }}>
                                        <div style={{ width: 16, height: 16, padding: 4, background: '#F4F7FE', borderRadius: 4, justifyContent: 'flex-start', alignItems: 'flex-start', gap: 10, display: 'flex' }}>
                                            <div style={{ width: 8, height: 8, background: '#9AB6F5', borderRadius: 9999 }} />
                                        </div>
                                        <div style={{ color: 'var(--Black, #363636)', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '600', letterSpacing: 0.32, wordWrap: 'break-word' }}>Rep Dashboard</div>
                                        <div style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4, background: '#D1FAE5', borderRadius: 25, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex' }}>
                                            <div style={{ color: '#067A59', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '500', letterSpacing: 0.24, wordWrap: 'break-word' }}>Online</div>
                                        </div>
                                    </div>
                                    <div style={{ alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'flex-end', gap: 12, display: 'inline-flex' }}>
                                        <div style={{ flex: '1 1 0', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                            <div style={{ alignSelf: 'stretch', paddingTop: 8, paddingBottom: 8, background: '#F8F9FA', borderRadius: 9, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', textAlign: 'center', color: 'var(--Black, #363636)', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '700', letterSpacing: 0.32, wordWrap: 'break-word' }}>24</div>
                                                <div style={{ alignSelf: 'stretch', textAlign: 'center', color: '#64748B', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.24, wordWrap: 'break-word' }}>Assigned</div>
                                            </div>
                                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', height: 6, background: '#60A5FA', borderRadius: 12 }} />
                                            </div>
                                        </div>
                                        <div style={{ flex: '1 1 0', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                            <div style={{ alignSelf: 'stretch', paddingTop: 8, paddingBottom: 8, background: '#F8F9FA', borderRadius: 9, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', textAlign: 'center', color: 'var(--Black, #363636)', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '700', letterSpacing: 0.32, wordWrap: 'break-word' }}>12</div>
                                                <div style={{ alignSelf: 'stretch', textAlign: 'center', color: '#64748B', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.24, wordWrap: 'break-word' }}>Converted</div>
                                            </div>
                                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', height: 6, background: '#FBBF24', borderRadius: 12 }} />
                                            </div>
                                        </div>
                                        <div style={{ flex: '1 1 0', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex' }}>
                                            <div style={{ alignSelf: 'stretch', paddingTop: 8, paddingBottom: 8, background: '#F8F9FA', borderRadius: 9, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', textAlign: 'center', color: 'var(--Black, #363636)', fontSize: 16, fontFamily: 'Public Sans', fontWeight: '700', letterSpacing: 0.32, wordWrap: 'break-word' }}>₹4.2L</div>
                                                <div style={{ alignSelf: 'stretch', textAlign: 'center', color: '#64748B', fontSize: 12, fontFamily: 'Public Sans', fontWeight: '400', letterSpacing: 0.24, wordWrap: 'break-word' }}>Target</div>
                                            </div>
                                            <div style={{ alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 8, display: 'flex' }}>
                                                <div style={{ alignSelf: 'stretch', height: 6, background: '#34D399', borderRadius: 12 }} />
                                            </div>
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
};

export default KeyFeature;

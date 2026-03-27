import React from "react";
import { BsPerson, BsFillPersonVcardFill } from "react-icons/bs";
import { IoDocumentOutline } from "react-icons/io5";
import { RxCountdownTimer } from "react-icons/rx";
import { LiaDesktopSolid } from "react-icons/lia";
import { FaRegCreditCard } from "react-icons/fa";
import CreditScore from "../../assets/HrmsImg/CreditScore.png";

const KeyFeature = () => {
    // Shared styles for the "Feature X" tags
    const featureTagStyle = {
        padding: '8px 12px',
        borderRadius: 33,
        outline: '1px #E3E3E3 solid',
        justifyContent: 'center',
        alignItems: 'center',
        display: 'inline-flex',
        color: '#0079FE',
        fontSize: '16px',
        fontFamily: 'Public Sans',
        fontWeight: '700'
    };

    return (
        <div style={{ width: '100%', padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
            {/* Main Heading */}
            <div style={{ textAlign: 'center', color: '#004CAF', fontSize: 'clamp(32px, 5vw, 52px)', fontFamily: 'Public Sans', fontWeight: '700' }}>
                Key Features
            </div>

            <div style={{ width: '100%', maxWidth: '1356px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* 1st box: Employee Information Hub (Full Width) */}
                <div style={{ 
                    width: '100%', 
                    padding: '24px', 
                    background: '#FCFEFF', 
                    borderRadius: '24px', 
                    border: '1px #E3E3E3 solid', 
                    display: 'flex', 
                    flexWrap: 'wrap', // Allows stacking on mobile
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    gap: '24px'
                }}>
                    <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div style={featureTagStyle}>Feature 1</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ color: '#1E293B', fontSize: '28px', fontFamily: 'Public Sans', fontWeight: '700' }}>Employee Information Hub</div>
                            <div style={{ maxWidth: '387px', color: '#1E293B', fontSize: '14px', fontFamily: 'Public Sans', fontWeight: '700' }}>
                                Access, Update, and Manage records anytime without clutter.
                            </div>
                        </div>
                    </div>
                    
                    {/* Visual Element for Box 1 */}
                    <div style={{ flex: '1 1 500px', minHeight: '300px', position: 'relative', overflow: 'hidden', display: 'flex', justifyContent: 'center' }}>
                        {/* Simplified the absolute positioning to be more container-friendly */}
                        <div style={{ width: '100%', maxWidth: '450px', height: '100%', position: 'relative' }}>
                             {/* Content of your profile/docs UI here - Kept relative for better scaling */}
                             <div style={{ width: '300px', padding: '20px', background: 'linear-gradient(133deg, #004FFF 0%, #7193FF 100%)', borderRadius: '12px', color: 'white' }}>
                                <BsFillPersonVcardFill size={24} />
                                <div style={{ marginTop: '15px', fontWeight: 'bold' }}>Arjun Mehta</div>
                                <div style={{ fontSize: '12px' }}>UX Designer • Joined Nov 2024</div>
                             </div>
                        </div>
                    </div>
                </div>

                {/* 2nd Row: Features 2, 3, and 4 (Grid/Flex Layout) */}
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
                    gap: '24px', 
                    width: '100%' 
                }}>
                    
                    {/* Feature 2: Payroll */}
                    <div style={{ padding: '24px', background: '#FCFEFF', borderRadius: '24px', border: '1px #E3E3E3 solid', display: 'flex', flexDirection: 'column', gap: '40px' }}>
                        <div>
                            <div style={featureTagStyle}>Feature 2</div>
                            <h3 style={{ fontSize: '24px', color: '#1E293B', marginTop: '20px' }}>Smart Payroll Automation</h3>
                            <p style={{ fontSize: '14px', color: '#1E293B' }}>Generate pay-slips, track revisions, and stay compliant.</p>
                        </div>
                        {/* Visual for Payroll - simplified for responsiveness */}
                        <div style={{ background: '#0079FE', padding: '15px', borderRadius: '12px', color: 'white' }}>
                             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>Sumit - April Payroll</span>
                                <strong>₹35,000</strong>
                             </div>
                        </div>
                    </div>

                    {/* Feature 3: Attendance */}
                    <div style={{ padding: '24px', background: '#FCFEFF', borderRadius: '24px', border: '1px #E3E3E3 solid', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div style={featureTagStyle}>Feature 3</div>
                        <h3 style={{ fontSize: '24px', color: '#1E293B' }}>Attendance Intelligence</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                             {['Rohan Kumar', 'Priya Sharma'].map((name, i) => (
                                <div key={i} style={{ padding: '10px', background: '#E5F5FF', borderRadius: '10px', display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '14px', fontWeight: '600' }}>{name}</span>
                                    <span style={{ fontSize: '12px', color: '#03762E' }}>Present</span>
                                </div>
                             ))}
                        </div>
                    </div>

                    {/* Feature 4: Performance */}
                    <div style={{ padding: '24px', background: '#FCFEFF', borderRadius: '24px', border: '1px #E3E3E3 solid', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                        <div style={{ alignSelf: 'flex-start' }}><div style={featureTagStyle}>Feature 4</div></div>
                        <h3 style={{ fontSize: '24px', color: '#1E293B', marginTop: '20px' }}>Growth Insights</h3>
                        <img src={CreditScore} alt="Credit Score" style={{ width: '100%', maxWidth: '250px', marginTop: '20px' }} />
                    </div>
                </div>

                {/* 3rd Row: Feature 5 (Wide) and Feature 6 (Small) */}
                <div style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: '24px' 
                }}>
                    {/* Feature 5: Analytics */}
                    <div style={{ flex: '2 1 600px', padding: '24px', background: '#FCFEFF', borderRadius: '24px', border: '1px #E3E3E3 solid' }}>
                        <div style={featureTagStyle}>Feature 5</div>
                        <h3 style={{ fontSize: '24px', color: '#1E293B', marginTop: '20px' }}>Data Driven Reports</h3>
                        <div style={{ marginTop: '20px', width: '100%', overflowX: 'auto' }}>
                             {/* Placeholder for your Chart SVG/Divs - they will now scale with the container */}
                             <div style={{ height: '150px', background: '#F9F9F9', borderRadius: '10px', display: 'flex', alignItems: 'flex-end', gap: '10px', padding: '10px' }}>
                                {[40, 70, 45, 90, 65, 80].map((h, i) => (
                                    <div key={i} style={{ flex: 1, height: `${h}%`, background: '#8061DB', borderRadius: '4px' }} />
                                ))}
                             </div>
                        </div>
                    </div>

                    {/* Feature 6: Integration */}
                    <div style={{ flex: '1 1 350px', padding: '24px', background: '#FCFEFF', borderRadius: '24px', border: '1px #E3E3E3 solid' }}>
                        <div style={featureTagStyle}>Feature 6</div>
                        <h3 style={{ fontSize: '24px', color: '#1E293B', marginTop: '20px' }}>Scalability</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' }}>
                             <div style={{ padding: '10px', border: '1px solid #EEE', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
                                <span>Slack</span>
                                <span style={{ color: '#4ADE80' }}>Connected</span>
                             </div>
                             <div style={{ padding: '10px', border: '1px solid #EEE', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
                                <span>WhatsApp</span>
                                <span style={{ color: '#7A7A7A' }}>Available</span>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default KeyFeature;
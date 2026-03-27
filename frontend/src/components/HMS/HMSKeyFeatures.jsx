import React from "react";
import hms_key_one from "../../assets/hms-key-one.png"
import hms_key_two from "../../assets/hms-key-two.png"
import hms_key_three from "../../assets/hms-key-three.png"
import hms_key_four from "../../assets/hms-key-four.png"
import hms_key_five from "../../assets/hms-key-five.png"
import hms_key_six from "../../assets/hms-key-six.png"
import id_logo from "../../assets/sms-key-logo-four.png"

const HMSKeyFeatures = () => {
  const styles = {
    section: {
      // background: "#f5f5f5",
      padding: "20px 0 24px",
   fontFamily:'"Public Sans", sans-serif',
   flexWrap:"wrap"

    },
    heading: {
      textAlign: "center",
      color: "#0070db",
      fontSize: "52px",
      fontWeight: 700,
      margin: "0 0 14px",
      fontFamily:'"Public Sans", sans-serif'
    },
    grid: {
      width: "1280px",
      maxWidth: "calc(100% - 24px)",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "16px",
    },
    card: {
      background: "#FCFEFF",
      border: "1px solid #e8e8e8",
      borderRadius: "18px",
      padding: "22px 24px",
      position: "relative",
      overflow: "hidden",
      minHeight: "364px",
    },
    largeCard: {
      gridColumn: "span 3",
      minHeight: "400px",
      display: "flex",
      justifyContent: "space-between",
      gap: "20px",
    },
    wideCard: {
      gridColumn: "span 2",
      minHeight: "398px",
    },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "7px 14px",
      borderRadius: "999px",
      border: "1px solid #d7d7d7",
      color: "#0a78ff",
      fontSize: "14px",
      fontWeight: 500,
      background: "#FCFEFF",
      marginBottom: "22px",
    },
    title: {
      margin: 0,
      color: "#273247",
      fontSize: "24px",
      fontWeight: 500,
      lineHeight: 1.2,
    },
    desc: {
      margin: "10px 0 0",
      color: "#465163",
      fontSize: "14px",
      lineHeight: 1.25,
      maxWidth: "330px",
    },
    leftBlock: {
      width: "44%",
      paddingTop: "4px",
    },
    admissionBox: {
      width: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    admissionInner: {
      width: "100%",
      background: "#f8ecec",
      borderRadius: "28px",
      padding: "16px",
    },
    admissionTitle: {
      background: "#f9f9f9",
      borderRadius: "22px 22px 0 0",
      padding: "18px 20px 10px",
      fontSize: "18px",
      color: "#293447",
    },
    admissionRow: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      background: "#f9f9f9",
      padding: "0 20px 14px",
    },
    inputBox: {
      background: "#d9e7f3",
      borderRadius: "8px",
      minHeight: "42px",
      padding: "0 16px",
      display: "flex",
      alignItems: "center",
      color: "#2d384b",
      fontSize: "16px",
      flex: 1,
    },
    inputWide: {
      flex: 1.5,
    },
    inputSmall: {
      maxWidth: "88px",
      justifyContent: "center",
      color: "#0b67ff",
    },
    inputWideFull: {
      width: "100%",
    },
    statusCol: {
      width: "96px",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    },
    status: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "7px 10px",
      borderRadius: "999px",
      fontSize: "12px",
      fontWeight: 500,
      whiteSpace: "nowrap",
    },
    approved: {
      background: "#dcf5e2",
      color: "#42b866",
    },
    pending: {
      background: "#f7e7b8",
      color: "#ca8a11",
    },
    avatars: {
      width: "96px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    avatar: {
      width: "22px",
      height: "22px",
      borderRadius: "50%",
      border: "2px solid #fff",
      marginLeft: "-5px",
    },
    miniCard: {
      position: "absolute",
      left: "28px",
      right: "28px",
      bottom: "22px",
      border: "1px solid #e7e7e7",
      borderRadius: "12px",
      background: "white",
      overflow: "hidden",
    },
    calendarCard: {
      padding: "12px 20px 14px",
      height: "174px",
    },
    calendarHead: {
      display: "flex",
      justifyContent: "space-between",
      color: "#7a8aa5",
      fontSize: "15px",
      marginBottom: "16px",
      fontWeight: 600,
    },
    calendarGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(7, 1fr)",
      gap: "10px 8px",
      textAlign: "center",
      fontSize: "12px",
      color: "#293447",
    },
    calendarDays: {
      fontWeight: 600,
      marginBottom: "14px",
    },
    calendarDate: {
      width: "24px",
      height: "24px",
      margin: "0 auto",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    calendarActive: {
      background: "#478cff",
      color: "#fff",
    },
    financeCard: {
      padding: "12px 14px",
      height: "180px",
    },
    financeSmall: {
      display: "block",
      color: "#808080",
      fontSize: "10px",
      marginBottom: "4px",
    },
    financeBig: {
      margin: "0 0 12px",
      fontSize: "22px",
      color: "#1f2430",
      fontWeight: 500,
    },
    financeBody: {
      display: "flex",
      justifyContent: "space-between",
      gap: "10px",
      alignItems: "flex-end",
    },
    bars: {
      display: "flex",
      gap: "10px",
      alignItems: "flex-end",
      height: "92px",
      width: "58%",
    },
    bar: {
      width: "12px",
      borderRadius: "4px 4px 0 0",
      background: "linear-gradient(to top, #6be482 0 48%, #d68df5 48% 100%)",
    },
    legend: {
      width: "38%",
      fontSize: "11px",
      color: "#414141",
      display: "flex",
      flexDirection: "column",
      gap: "14px",
    },
    dot: {
      width: "7px",
      height: "7px",
      display: "inline-block",
      borderRadius: "50%",
      marginRight: "6px",
    },
    marksCard: {
      height: "210px",
      padding: 0,
    },
    marksHead: {
      background: "#e8f0ff",
      color: "#4461a7",
      fontSize: "16px",
      fontWeight: 700,
      padding: "12px 16px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: "12px",
      color: "#3a4558",
    },
    thtd: {
      border: "1px solid #d9d9d9",
      padding: "8px 10px",
      textAlign: "center",
    },
    portalWrap: {
      position: "absolute",
      inset: "110px 22px 18px 22px",
    },
    portalCard: {
      position: "absolute",
      background: "white",
      border: "1px solid #d8d8d8",
      borderRadius: "20px",
      overflow: "hidden",
    },
    portalTitle: {
      margin: 0,
      padding: "18px 22px 14px",
      fontSize: "22px",
      fontWeight: 500,
      color: "#202020",
    },
    portalTable: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: "12px",
    },
    portalHeadRow: {
      background: "#EDF9FD",
    },
    portalCell: {
      padding: "14px 16px",
      borderTop: "1px solid #d8d8d8",
      textAlign: "left",
      color: "#555",
    },
    leftPortal: {
      width: "280px",
      height: "220px",
      left: "250px",
      bottom: 0,
      zIndex: 1,
    },
    rightPortal: {
      width: "430px",
      height: "340px",
      right: 0,
      top: 0,
      zIndex: 2,
    },
    transportCard: {
      height: "224px",
      padding: 0,
      background: "#f7f7f7",
    },
    mapArea: {
      height: "160px",
      background:
        "linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), repeating-linear-gradient(0deg, #ececec 0, #ececec 2px, transparent 2px, transparent 34px), repeating-linear-gradient(90deg, #ececec 0, #ececec 2px, transparent 2px, transparent 44px)",
      position: "relative",
    },
    mapBtn: {
      position: "absolute",
      bottom: "18px",
      width: "34px",
      height: "34px",
      borderRadius: "50%",
      background: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#263248",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    },
    mapLocation: {
      position: "absolute",
      right: "34px",
      bottom: "20px",
      fontSize: "18px",
      fontWeight: 500,
      color: "#5b5b5b",
    },
    addressBar: {
      height: "64px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "16px",
      fontWeight: 700,
      color: "#212638",
      background: "#fff",
    },
  };

  const days = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  const dates = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Key Features</h2>

      <div style={styles.grid}>
        <div style={{ ...styles.card, ...styles.largeCard }}>
          <div style={styles.leftBlock}>
            <span style={styles.badge}>Feature 1</span>
            <h3 style={styles.title}>Reservations & Booking Management</h3>
            <p style={styles.desc}>
              Easily create, view, edit, and manage bookings including future reservations, cancellations, and tentative bookings—all in one place.
            </p>
          </div>

          {/* <div style={styles.admissionBox}>
            <div style={styles.admissionInner}>
              <div style={styles.admissionTitle}>Student Application</div>

              <div style={styles.admissionRow}>
                <div style={styles.inputBox}>Name</div>
                <div style={styles.inputBox}>Students</div>
                <div style={styles.statusCol}>
                  <span style={{ ...styles.status, ...styles.approved }}>✓ Approved</span>
                  <span style={{ ...styles.status, ...styles.pending }}>→ Pending</span>
                </div>
              </div>

              <div style={styles.admissionRow}>
                <div style={{ ...styles.inputBox, ...styles.inputWide }}>Syllabus</div>
                <div style={{ ...styles.inputBox, ...styles.inputSmall }}>No Fee</div>
                <div style={styles.avatars}>
                  <span style={{ ...styles.avatar, marginLeft: 0, background: "#2867f0" }} />
                  <span style={{ ...styles.avatar, background: "#47c56c" }} />
                  <span style={{ ...styles.avatar, background: "#f3ae18" }} />
                </div>
              </div>

              <div style={styles.admissionRow}>
                <div style={{ ...styles.inputBox, ...styles.inputWideFull }}>
                  Class Allocations
                </div>
              </div>
            </div>
          </div> */}
          <img style={{width:"600px", height:"271px"}} src={hms_key_one} alt="sms_key_one" />
        </div>

        <div style={styles.card}>
          <span style={styles.badge}>Feature 2</span>
          <h3 style={styles.title}>Check-in & Check-out Operations</h3>
          <p style={styles.desc}>
            Handle guest arrivals and departures smoothly with support for walk-ins, early check-ins, late check-outs, and stay extensions.
          </p>

          {/* <div  style={{ ...styles.miniCard, ...styles.calendarCard, backgroundColor:"#FCFEFF" }}>
            <div style={styles.calendarHead}>
              <span>February 2021</span>
              <div>‹ ›</div>
            </div>

            <div style={{ ...styles.calendarGrid, ...styles.calendarDays }}>
              {days.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>

            <div style={styles.calendarGrid}>
              {dates.map((n) => (
                <span
                  key={n}
                  style={
                    n === 23 || n === 27
                      ? { ...styles.calendarDate, ...styles.calendarActive }
                      : styles.calendarDate
                  }
                >
                  {n}
                </span>
              ))}
            </div>
          </div> */}
           <div style={{display:"flex", justifyContent:"end",alignItems:"end",paddingTop:"20px"}}>
            <img  src={hms_key_two} alt="sms_key_two" />
           </div>
        </div>

        <div style={styles.card}>
          <span style={styles.badge}>Feature 3</span>
          <h3 style={styles.title}>Billing & Payment Management</h3>
          <p style={styles.desc}>Manage invoices, collect payments, track pending dues, add extra charges, and process refunds with complete financial visibility.</p>

          {/* <div style={{ ...styles.miniCard, ...styles.financeCard }}>
            <small style={styles.financeSmall}>Fees Collected</small>
            <h4 style={styles.financeBig}>83.9K</h4>

            <div style={styles.financeBody}>
              <div style={styles.bars}>
                {[45, 58, 50, 38, 64, 24].map((h, i) => (
                  <span key={i} style={{ ...styles.bar, height: `${h}%` }} />
                ))}
              </div>

              <div style={styles.legend}>
                <div>
                  <i style={{ ...styles.dot, background: "#61d774" }}></i> Collected <b>2,3K</b>
                </div>
                <div>
                  <i style={{ ...styles.dot, background: "#d58cf5" }}></i> Pending <b>1,6K</b>
                </div>
                <div>
                  <i style={{ ...styles.dot, background: "#f29be2" }}></i> Overdue <b>1,1K</b>
                </div>
              </div>
            </div>
          </div> */}
           <div style={{display:"flex", justifyContent:"center",paddingTop:"30px"}}>
            <img src={hms_key_three} alt="sms_key_three" />
           </div>
        </div>

        <div style={styles.card}>
          <span style={styles.badge}>Feature 4</span>
          <h3 style={styles.title}>Room & Inventory Control</h3>
          <p style={styles.desc}>Assign, change, and manage rooms efficiently while handling availability, amenities, and services across your property.</p>

          {/* <div style={{ ...styles.miniCard, ...styles.marksCard }}>
            <div style={styles.marksHead}>Marks</div>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.thtd}>Subjects</th>
                  <th style={styles.thtd}>Marks</th>
                  <th style={styles.thtd}>Lower</th>
                  <th style={styles.thtd}>Upper</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={styles.thtd}>English</td>
                  <td style={styles.thtd}>85</td>
                  <td style={styles.thtd}>85</td>
                  <td style={styles.thtd}>85</td>
                </tr>
                <tr>
                  <td style={styles.thtd}>Maths</td>
                  <td style={styles.thtd}>78</td>
                  <td style={styles.thtd}>78</td>
                  <td style={styles.thtd}>78</td>
                </tr>
                <tr>
                  <td style={styles.thtd}>Science</td>
                  <td style={styles.thtd}>65</td>
                  <td style={styles.thtd}>65</td>
                  <td style={styles.thtd}>65</td>
                </tr>
              </tbody>
            </table>
          </div> */}
          <div style={{
             display:"flex", justifyContent:"center", alignItems:"center",
             paddingTop:"30px"
          }}>
            <img src={hms_key_four} alt="sms_key_four" />
          </div>
        </div>

        <div style={{ ...styles.card, ...styles.wideCard }}>
          <span style={styles.badge}>Feature 5</span>
          <h3 style={styles.title}>Front Desk Operations & Daily Management</h3>
          <p style={styles.desc}>Track shift cash summaries, manage daily operations, and ensure smooth front desk workflows without confusion.</p>

          {/* <div style={styles.portalWrap}>
            <div style={{ ...styles.portalCard, ...styles.leftPortal }}>
              <h4 style={styles.portalTitle}>All Teachers</h4>
              <table style={styles.portalTable}>
                <thead style={styles.portalHeadRow}>
                  <tr>
                    <th style={styles.portalCell}>No</th>
                    <th style={styles.portalCell}>Students</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td style={styles.portalCell}>01</td><td style={styles.portalCell}>
                   <span style={{display:"flex", alignItems:"center", gap:"3"}}><img src={id_logo} alt="" /> Sophia Wilson</span></td></tr>
                  <tr><td style={styles.portalCell}>01</td><td style={styles.portalCell}> <span style={{display:"flex", alignItems:"center", gap:"3"}}><img src={id_logo} alt="" /> Sophia Wilson</span></td></tr>
                  <tr><td style={styles.portalCell}>01</td><td style={styles.portalCell}> <span style={{display:"flex", alignItems:"center", gap:"3"}}><img src={id_logo} alt="" /> Sophia Wilson</span></td></tr>
                </tbody>
              </table>
            </div>

            <div style={{ ...styles.portalCard, ...styles.rightPortal }}>
              <h4 style={styles.portalTitle}>All Students List</h4>
              <table style={styles.portalTable}>
                <thead style={styles.portalHeadRow}>
                  <tr>
                    <th style={styles.portalCell}>No</th>
                    <th style={styles.portalCell}>Students</th>
                    <th style={styles.portalCell}>Roll num</th>
                    <th style={styles.portalCell}>Class</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td style={styles.portalCell}>01</td><td style={styles.portalCell}> <span style={{display:"flex", alignItems:"center", gap:"3"}}><img src={id_logo} alt="" /> Sophia Wilson</span></td><td style={styles.portalCell}>522bcs009</td><td style={styles.portalCell}>12 - A</td></tr>
                  <tr><td style={styles.portalCell}>02</td><td style={styles.portalCell}> <span style={{display:"flex", alignItems:"center", gap:"3"}}><img src={id_logo} alt="" /> Sophia Wilson</span></td><td style={styles.portalCell}>522bcs009</td><td style={styles.portalCell}>12 - A</td></tr>
                  <tr><td style={styles.portalCell}>03</td><td style={styles.portalCell}> <span style={{display:"flex", alignItems:"center", gap:"3"}}><img src={id_logo} alt="" /> Sophia Wilson</span></td><td style={styles.portalCell}>522bcs009</td><td style={styles.portalCell}>12 - A</td></tr>
                  <tr><td style={styles.portalCell}>04</td><td style={styles.portalCell}>Sophia Wilson</td><td style={styles.portalCell}>522bcs009</td><td style={styles.portalCell}>12 - A</td></tr>
                </tbody>
              </table>
            </div>
          </div> */}
           <div style={{display:"flex", justifyContent:"end"}}>
            <img src={hms_key_five} alt="{sms_key_five" />
          </div>
        </div>

        <div style={styles.card}>
          <span style={styles.badge}>Feature 6</span>
          <h3 style={styles.title}>User Management & Reporting</h3>
          <p style={styles.desc}>
           Control staff access with role-based permissions and gain insights through reports, analytics, and system settings.
          </p>

          {/* <div style={{ ...styles.miniCard, ...styles.transportCard }}>
            <div style={styles.mapArea}>
              <span style={{ ...styles.mapBtn, left: "18px" }}>←</span>
              <span style={styles.mapLocation}>Jakarta</span>
              <span style={{ ...styles.mapBtn, right: "18px" }}>⚙</span>
            </div>
            <div style={styles.addressBar}>Add an address</div>
          </div> */}
          <div>
            <img src={hms_key_six} alt="{sms_key_five" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HMSKeyFeatures;
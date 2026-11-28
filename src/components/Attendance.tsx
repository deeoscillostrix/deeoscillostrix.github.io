import React from "react";
import { MyModal } from ".";
import { conAttendance } from "../data";

function MyDateParser(thisDate: Date): string {
  const options: Intl.DateTimeFormatOptions = { month: "long" };
  return `${thisDate.getDate()} ${thisDate.toLocaleString("default", options)}`;
  // return `${thisDate.getDate()} ${thisDate.toLocaleString("default", options)} ${thisDate.getFullYear()}`;
}

function isComingSoon(startDate: Date, endDate: Date) {
  const todaysDate = new Date();
  if (todaysDate < startDate)
    return <span className="text-accent font-light">(soon)</span>;
  if (todaysDate <= endDate)
    return <span className="text-secondary font-light">(Ongoing!)</span>;

  return null;
}

function isCurrentYear(currentAttendanceYear: string): boolean {
  return parseInt(currentAttendanceYear) - new Date().getFullYear() == 0;
}

// const AttendanceAccordion = () => {
//   const accordionName = "accordion-conAttendance";

//   const thisYear = new Date().getFullYear();
//   const thisMonth = new Date().getMonth();

//   return (
//     <div className="join join-vertical bg-base-100 w-full">
//       {Object.keys(conAttendance)
//         // .reverse()
//         .sort((a, b) => parseInt(b) - parseInt(a)) // sort years in descending order
//         .filter(
//           (attYear) =>
//             // display entries for next year if it's currently December (thisMonth >= 11)
//             // otherwise show only all entries up to this year
//             (thisMonth >= 11 && parseInt(attYear) <= thisYear + 1) ||
//             parseInt(attYear) <= thisYear,
//         )
//         .map((attYear, key) => (
//           <div
//             key={key}
//             className="collapse-arrow join-item border-primary text-primary collapse border"
//           >
//             <input type="checkbox" name={accordionName} />
//             <div className="collapse-title font-semibold">
//               {attYear}{" "}
//               {parseInt(attYear) - new Date().getFullYear() == 0 && `⭐`}
//             </div>
//             <div className="collapse-content text-left text-sm">
//               <ul className="list-[circle] ps-4">
//                 {conAttendance[parseInt(attYear)].map((con, key) => (
//                   <li key={key} className="py-1">
//                     <span className="font-medium">
//                       {MyDateParser(con.startDate)}
//                       {MyDateParser(con.endDate) !== MyDateParser(con.startDate)
//                         ? " - " + MyDateParser(con.endDate)
//                         : ""}{" "}
//                       ({con.timeZone})
//                     </span>
//                     <br />
//                     {con.website ? (
//                       <a
//                         className="hover:text-secondary transition ease-in-out hover:cursor-pointer"
//                         href={con.website}
//                         target="_blank"
//                       >
//                         {con.name}
//                       </a>
//                     ) : (
//                       con.name
//                     )}{" "}
//                     {isComingSoon(con.startDate, con.endDate)}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         ))}
//     </div>
//   );
// };

const AttendanceTabs = () => {
  const tabGroupName = "tabs-conAttendance";

  const thisYear = new Date().getFullYear();
  const thisMonth = new Date().getMonth();

  // const isCurrentYear = (currentAttendanceYear: string): boolean =>
  //   parseInt(currentAttendanceYear) - new Date().getFullYear() == 0;

  function hasYearAnyConventions(attYear: number): boolean {
    // display entries for next year if it's currently September (thisMonth >= 8)
    // otherwise show only all entries up to this year
    // but do not include if no con attendance for that year
    return (
      ((thisMonth >= 8 && attYear <= thisYear + 1) || attYear <= thisYear) &&
      conAttendance[attYear].length > 0
    );
  }

  const ConsEntry = ({ attYear }: { attYear: string }) => {
    return (
      <React.Fragment>
        <input
          type="radio"
          name={tabGroupName}
          className="tab text-primary me-1 shadow-md"
          aria-label={`${attYear} ${isCurrentYear(attYear) ? `⭐` : ""}`}
          // aria-label={attYear + " " + (isCurrentYear(attYear) ? `⭐` : "")}
          defaultChecked={isCurrentYear(attYear)}
        />
        <div className="tab-content bg-base-100 border-base-300 text-primary max-h-72 overflow-y-auto p-4">
          <ul className="text-left text-sm">
            {conAttendance[parseInt(attYear)].map((con, key) => (
              <React.Fragment key={`con${attYear}-${con.codename}`}>
                <li className="py-1">
                  <span className="font-medium">
                    {MyDateParser(con.startDate)}
                    {MyDateParser(con.endDate) !== MyDateParser(con.startDate)
                      ? " - " + MyDateParser(con.endDate)
                      : ""}{" "}
                    ({con.timeZone})
                  </span>
                  <br />
                  {con.website ? (
                    <a
                      className="hover:text-secondary transition ease-in-out hover:cursor-pointer"
                      {...{ href: con.website, target: "_blank" }}
                    >
                      {con.name}
                    </a>
                  ) : (
                    con.name
                  )}{" "}
                  {isComingSoon(con.startDate, con.endDate)}
                </li>
                {key < conAttendance[parseInt(attYear)].length - 1 && <hr />}
              </React.Fragment>
            ))}
          </ul>
        </div>
      </React.Fragment>
    );
  };

  return (
    <>
      <div
        className="tabs tabs-box border-primary bg-amber-50"
        id="tabs-conAttendance"
      >
        {Object.keys(conAttendance)
          .sort((a, b) => parseInt(b) - parseInt(a)) // sort years in descending order
          .filter((attYear) => hasYearAnyConventions(parseInt(attYear)))
          .map((attYear) => (
            <ConsEntry key={`con${attYear}`} {...{ attYear }} />
          ))}
      </div>
    </>
  );
};

const Attendance = () => {
  const modalId = "modal_attendance";
  const title = "Con Attendance";

  return (
    <>
      <MyModal modalId={modalId} title={title}>
        {/* <AttendanceAccordion /> */}
        <AttendanceTabs />

        <p className="text-sm">
          {/* 
          The events marked as "soon" only mean that I have registered for them.
          Unfortunately, given how life sometimes laughs at our suffering, there may be 
          circumstances that'll make me unable to go for an event. :'>
           */}
          If you are attending any one of these cons, come and say hi!
        </p>
      </MyModal>
    </>
  );
};

export default Attendance;

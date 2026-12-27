const paths = {
  search:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  feather:"M3 21 16 8M6 18v-6l8-8a4.24 4.24 0 0 1 6 6l-3 3h-5l2 2-3 3Z",
  book:"M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  arrow:"M3 12h17m-6-6 6 6-6 6",
  mail:"M3 5h18v14H3zM3 6l9 7 9-7",
  x:"M3 3h5l13 18h-5ZM3 21l7.5-8.5M14 10l6-7",
  github:"M9 22v-4c-4 1-4-2-6-3m12 7v-4q0-2-1-3c5-.5 7-3 7-7q0-2-2-4l0-3-4 2q-3-1-6 0L5 1v3Q3 6 3 8c0 4 2 6.5 7 7q-1 1-1 3",
};
export default function Icon({name}:{name:keyof typeof paths}) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>
}

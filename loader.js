// Question files are downloaded only when a student picks a course that needs them.

const BANKS = {};
const addBanks = (banks) => Object.assign(BANKS, banks);
const loading = {};

// resolves true once the course's questions are ready, false if the file could not load
function loadBank(course) {
  if (BANKS[course.bank]) return Promise.resolve(true);
  const src = `data-${course.file}.js`;
  loading[src] ||= new Promise((done) => {
    const tag = document.createElement("script");
    tag.src = src;
    tag.onload = () => done();
    tag.onerror = () => {
      delete loading[src];
      tag.remove();
      done();
    };
    document.head.append(tag);
  });
  return loading[src].then(() => !!BANKS[course.bank]);
}

// URL of a project screenshot in public/img/projects/ (small = the 800px card version).
export const shotUrl = (name: string, small = false) => `/img/projects/${name}${small ? '-sm' : ''}.webp`;

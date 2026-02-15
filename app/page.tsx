export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="animate-typewriter overflow-hidden whitespace-nowrap border-r-4 border-r-black dark:border-r-white pr-5 text-5xl text-black dark:text-white font-mono">
          luettes
        </h1>
        <div>
          <div className="w-full h-auto py-8 flex items-center justify-center gap-2 flex-wrap">
            <a
              href="javascript:;"
              className="p-2 rounded-full flex items-center border border-gray-500 justify-center transition-all duration-500 hover:border-gray-100 hover:bg-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 72 72"
                fill="none"
              >
                <path
                  d="M24.7612 55.999V28.3354H15.5433V55.999H24.7621H24.7612ZM20.1542 24.5591C23.3679 24.5591 25.3687 22.4348 25.3687 19.7801C25.3086 17.065 23.3679 15 20.2153 15C17.0605 15 15 17.065 15 19.7799C15 22.4346 17.0001 24.5588 20.0938 24.5588H20.1534L20.1542 24.5591ZM29.8633 55.999H39.0805V40.5521C39.0805 39.7264 39.1406 38.8985 39.3841 38.3088C40.0502 36.6562 41.5668 34.9455 44.1138 34.9455C47.4484 34.9455 48.7831 37.4821 48.7831 41.2014V55.999H58V40.1376C58 31.6408 53.4532 27.6869 47.3887 27.6869C42.4167 27.6869 40.233 30.4589 39.0198 32.347H39.0812V28.3364H29.8638C29.9841 30.9316 29.8631 56 29.8631 56L29.8633 55.999Z"
                  fill="#111827"
                />
              </svg>
            </a>
            <a
              href="javascript:;"
              className="p-2 rounded-full flex items-center border border-gray-500 justify-center transition-all duration-500 hover:border-gray-100 hover:bg-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 71 71"
                fill="none"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M56.5615 18.2428C58.8115 18.8504 60.58 20.6234 61.1778 22.8708C62.2654 26.9495 62.2654 35.4647 62.2654 35.4647C62.2654 35.4647 62.2654 43.98 61.1778 48.0586C60.5717 50.3144 58.8032 52.0873 56.5615 52.6866C52.4932 53.7771 36.1703 53.7771 36.1703 53.7771C36.1703 53.7771 19.8557 53.7771 15.7791 52.6866C13.5291 52.079 11.7606 50.306 11.1628 48.0586C10.0752 43.98 10.0752 35.4647 10.0752 35.4647C10.0752 35.4647 10.0752 26.9495 11.1628 22.8708C11.7689 20.615 13.5374 18.8421 15.7791 18.2428C19.8557 17.1523 36.1703 17.1523 36.1703 17.1523C36.1703 17.1523 52.4932 17.1523 56.5615 18.2428ZM44.5142 35.4647L30.9561 43.314V27.6154L44.5142 35.4647Z"
                  fill="#111827"
                />
              </svg>
            </a>
            <a
              href="javascript:;"
              className="p-2 rounded-full flex items-center border border-gray-500 justify-center transition-all duration-500 hover:border-gray-100 hover:bg-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 72 72"
                fill="none"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M36 13C23.2975 13 13 23.4508 13 36.3416C13 46.6428 19.6275 55.3765 28.7025 58.4223C29.8525 58.6401 30.275 57.9103 30.275 57.2863C30.275 56.7263 30.2525 54.8694 30.2413 52.9226C23.5738 54.4211 22.2238 49.6456 22.2238 49.6456C21.1738 47.0006 19.6475 46.2763 19.6475 46.2763C17.5388 44.8167 19.8038 44.8446 19.8038 44.8446C22.1375 45.0095 23.3663 47.2582 23.3663 47.2582C25.4413 50.8641 28.9113 49.7629 30.3188 49.1612C30.5263 47.6349 31.1175 46.5393 31.77 45.9153C26.385 45.2857 20.715 43.2798 20.715 34.3338C20.715 31.8349 21.615 29.7896 23.41 28.1855C23.1663 27.5532 22.38 25.2127 23.6313 22.0358C23.6313 22.0358 25.5825 21.3617 30.2188 24.3406C32.0775 23.7863 34.0463 23.5102 36 23.4991C37.9538 23.5102 39.9238 23.7863 41.7863 24.3406C46.4175 21.3617 48.365 22.0358 48.365 22.0358C49.62 25.2127 48.8325 27.5532 48.59 28.1855C50.39 29.7896 51.2825 31.8349 51.2825 34.3338C51.2825 43.3021 45.6013 45.2774 40.2 45.8931C41.0175 46.6539 41.7413 48.1441 41.7413 50.4268C41.7413 53.6928 41.7138 56.3212 41.7138 57.2863C41.7138 57.9159 42.1288 58.6512 43.2988 58.4195C52.3825 55.3682 59 46.6372 59 36.3416C59 23.4508 48.7038 13 36 13Z"
                  fill="#111827"
                />
              </svg>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

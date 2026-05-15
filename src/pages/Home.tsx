import Header from '../components/Header';

export default function Home() {
    return (
        <>
            {/* Box */}
            <main className='border border-blue flex flex-col items-center justify-start w-full h-auto'>
                <Header/>
                <div className=""></div>
                
                {/* Main Container */}
                <div className="container border border-blue-600">Hello</div>
            </main>

        </>
    );
}
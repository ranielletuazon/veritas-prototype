// This is just a sample for template (Copy paste for purpose)

import Header from '../components/Header';

export default function Template() {
    return (
        <>
            {/* Box */}
            <main className='border border-blue flex flex-col items-center justify-start w-full h-auto'>
                <div className=""></div>
                
                {/* Main Container (add min-h-screen for minimum. or h-auto instead)*/}
                <div className="container border border-blue">Hello</div>
            </main>

        </>
    );
}
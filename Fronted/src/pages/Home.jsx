import { Link } from "react-router-dom";
const Home = () => {

    return (
        <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    Welcome 👋
                </h1>
                <p className="text-gray-500 mb-8">
                    Create and explore posts easily
                </p>
                <div className="flex flex-col gap-4">
                    <Link to={'/create-post'}>
                        <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-900 transition duration-200">
                            Create Post
                        </button>
                    </Link>
                    <Link to={'/post'}><button className="w-full border border-black text-black py-3 rounded-xl font-medium hover:bg-black hover:text-white transition duration-200">
                        View Feed
                    </button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Home;
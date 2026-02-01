import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import NewsCard from "../components/NewsCard.jsx";
import { Loader2 } from "lucide-react";

const News = ({ category, country, articles, setArticles }) => {
  //https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}
  //VITE_API_KEY=f5c0422261a045fb980f49d58831649b

  const [loading, setLoading] = useState(false);

  const fetchAllNews = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${
          import.meta.env.VITE_API_KEY
        }`
      );
      setArticles(response.data.articles);
      console.log(response.data.articles);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllNews();
  }, [category]);
  return (
    <>
      {loading ? (
        <div className="bg-gray-200 dark:bg-gray-800 h-screen flex flex-col gap-3 items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin dark:text-gray-200" />
          <h1 className="text-gray-800 text-xl font-semibold dark:text-gray-200">
            Loading...
          </h1>
        </div>
      ) : (
        <div className="bg-gray-200 dark:bg-gray-800 py-24 px-4 md:px-0">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-7">
            {articles.map((article, index) => {
              return <NewsCard key={index} article={article} />;
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default News;

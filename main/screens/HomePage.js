import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import axios from 'axios';
import HeroWidget from '../components/HeroWidget';
import CardWidget from '../components/CardWidget';

const HomePage = () => {
  const [newsList, setNewsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 2);

      const formattedDate = `${yesterday.getFullYear()}-${String(
        yesterday.getMonth() + 1
      ).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

      const url = `https://newsapi.org/v2/everything?q=Apple&from=${formattedDate}&sortBy=popularity&apiKey=a8213b6d42914d84b70797001e7eb967`;

      const response = await axios.get(url);

      if (response.status === 200) {
        const articles = response.data.articles.slice(0, 10);
        setNewsList(articles);
      }
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <HeroWidget title="Today's News" />
      <View style={{ height: 20 }} />

      {isLoading && <ActivityIndicator size="large" color="#2196F3" />}

      {!isLoading && newsList.length === 0 && (
        <Text style={styles.errorText}>
          No news found... Check your internet connection and try again.
        </Text>
      )}

      {newsList.map((article, index) => (
        <CardWidget
          key={index}
          heading={article.title}
          description={article.description}
          imageUrl={article.urlToImage}
        />
      ))}
    </ScrollView>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  errorText: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginHorizontal: 20,
    color: '#333',
  },
});

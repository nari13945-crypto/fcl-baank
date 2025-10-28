import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { Button } from 'react-native-paper';

const { width } = Dimensions.get('window');

const slides = [
  {
    title: 'Managing Your Money',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting',
    image: require('../../assets/one.png'),
  },
  {
    title: 'Pay All Of Your Monthly Bills',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting',
    image: require('../../assets/twoo.png'),
  },
  {
    title: '24/7 Support & Instant Alerts',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting',
    image: require('../../assets/three.png'),
  },
];

export default function OnboardingScreen({ navigation }) {
  const [index, setIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleNext = () => {
    if (index < slides.length - 1) {
      flatListRef.current.scrollToIndex({ index: index + 1, animated: true });
    } else {
      navigation.replace('Login');
    }
  };

  const handleSkip = () => {
    navigation.replace('Login');
  };

  const onScroll = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(contentOffsetX / width);
    if (newIndex !== index) setIndex(newIndex);
  };

  const renderItem = ({ item }) => (
    <View style={styles.slide}>
      <Image source={item.image} style={styles.illustration} resizeMode="contain" />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.desc}>{item.description}</Text>
    </View>
  );

  const buttonText = index < slides.length - 1 ? 'Next' : 'Get Started';
  const buttonColor = '#2563eb';

  return (
    <View style={styles.container}>
      <FlatList
        data={slides}
        renderItem={renderItem}
        keyExtractor={(_, i) => i.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        ref={flatListRef}
        extraData={index}
        getItemLayout={(_, i) => ({
          length: width,
          offset: width * i,
          index: i,
        })}
        initialScrollIndex={0}
      />

      <View style={styles.dotsContainer}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, { opacity: i === index ? 0.8 : 0.24 }]}
          />
        ))}
      </View>

      <Button
        mode="contained"
        style={styles.button}
        buttonColor={buttonColor}
        textColor="#fff"
        onPress={handleNext}
      >
        {buttonText}
      </Button>
      {index === slides.length - 1 && (
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafd' }, // one color for all backgrounds
  slide: {
    width,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
    backgroundColor: '#f9fafd', // one color for all slides
    flex: 1,
  },
  illustration: {
    width: 320,
    height: 320,
    marginBottom: 32,
    marginTop: 32,
  },
  title: {
    fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#222', textAlign: 'center',
  },
  desc: {
    fontSize: 14, color: '#222', marginBottom: 24, textAlign: 'center', paddingHorizontal: 20,
  },
  button: {
    width: 300,
    borderRadius: 25,
    alignSelf: 'center',
    marginBottom: 30,
    backgroundColor: '#2563eb',
  },
  skipBtn: { position: 'absolute', top: 40, right: 30, zIndex: 1 },
  skipText: { color: '#222', fontWeight: 'bold', fontSize: 16 },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 12,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    backgroundColor: '#2563eb',
  },
});

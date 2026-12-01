import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Carousel } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

interface Slide {
  id: string;
  title: string;
  background: string;
}

const slides: Slide[] = [
  { id: 'sunrise', title: 'Sunrise', background: '#FFB74D' },
  { id: 'forest', title: 'Forest', background: '#81C784' },
  { id: 'ocean', title: 'Ocean', background: '#64B5F6' },
  { id: 'dusk', title: 'Dusk', background: '#BA68C8' },
];

const renderSlide = ({ item }: { item: Slide }) => (
  <View style={[styles.slide, { backgroundColor: item.background }]}>
    <Text style={styles.slideTitle}>{item.title}</Text>
  </View>
);

const keyExtractor = (item: Slide) => item.id;

const CarouselScreen = () => {
  const [index, setIndex] = React.useState(0);
  const [autoIndex, setAutoIndex] = React.useState(0);

  return (
    <GalleryScreen id="carousel" title="Carousel">
      <Section title="Uncontrolled" description="swipe, the dots follow the current item">
        <Carousel testID="carousel-basic" data={slides} keyExtractor={keyExtractor} renderItem={renderSlide} />
      </Section>

      <Section title="Controlled" description="index + onIndexChange, driven from the buttons too">
        <Carousel
          testID="carousel-controlled"
          data={slides}
          keyExtractor={keyExtractor}
          renderItem={renderSlide}
          index={index}
          onIndexChange={setIndex}
        />
        <Readout label="Index" value={index} testID="carousel-index" />
        <View style={styles.actions}>
          <Button testID="carousel-prev" label="Previous" variation="outlined" onPress={() => setIndex(Math.max(index - 1, 0))} />
          <Button testID="carousel-next" label="Next" onPress={() => setIndex(Math.min(index + 1, slides.length - 1))} />
        </View>
      </Section>

      <Section title="Peek" description="peek shows the adjacent items">
        <Carousel testID="carousel-peek" data={slides} keyExtractor={keyExtractor} renderItem={renderSlide} peek={32} />
      </Section>

      <Section title="Autoplay" description="advances every 3 seconds, pauses while dragging and with reduced motion">
        <Carousel
          testID="carousel-autoplay"
          data={slides}
          keyExtractor={keyExtractor}
          renderItem={renderSlide}
          autoPlay
          autoPlayInterval={3000}
          onIndexChange={setAutoIndex}
        />
        <Readout label="Autoplay index" value={autoIndex} testID="carousel-autoplay-index" />
      </Section>

      <Section title="Without indicator">
        <Carousel
          testID="carousel-plain"
          data={slides}
          keyExtractor={keyExtractor}
          renderItem={renderSlide}
          showIndicator={false}
        />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  slide: { height: 140, borderRadius: 12, marginHorizontal: 4, alignItems: 'center', justifyContent: 'center' },
  slideTitle: { fontSize: 20, fontWeight: '600', color: '#FFFFFF' },
  actions: { flexDirection: 'row', gap: 12 },
});

export default CarouselScreen;

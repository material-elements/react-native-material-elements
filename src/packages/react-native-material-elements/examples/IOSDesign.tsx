import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { Button, CheckBox, Container, Divider, SegmentedControl, Switch, TextField, ThemeProvider } from '../src';

function App(): React.JSX.Element {
  const [index, setIndex] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [isChecked, setIsChecked] = useState(true);

  return (
    // `design="ios"` gives every component the iOS look, `themeVersion="v3"` uses the iOS color palette and type scale
    <ThemeProvider design="ios" themeVersion="v3">
      <SafeAreaView style={styles.flex}>
        <ScrollView>
          <Container style={styles.container}>
            <Button label="Continue" />
            <Button label="Tinted" variation="outlined" />
            <Button label="Plain" variation="text" />
            <Divider />
            <TextField placeholder="Name" />
            <Switch isActive={isActive} onToggle={() => setIsActive(value => !value)} />
            <CheckBox isChecked={isChecked} onPress={() => setIsChecked(value => !value)} label="Remember me" />
            <SegmentedControl
              data={['One', 'Two', 'Three']}
              selectedIndex={index}
              onChange={(_, selected) => setIndex(selected)}
            />
            {/* A component level prop wins over the provider */}
            <Button label="Material button" design="material" />
          </Container>
        </ScrollView>
      </SafeAreaView>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    gap: 16,
  },
});

export default App;

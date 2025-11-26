import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import UnitSelectorModal from './UnitSelectorModal';

const CONVERSION_TYPES = {
  LENGTH: 'length',
  TEMPERATURE: 'temperature',
};

const LENGTH_UNITS = {
  METERS: 'meters',
  FEET: 'feet',
};

const TEMPERATURE_UNITS = {
  CELSIUS: 'celsius',
  FAHRENHEIT: 'fahrenheit',
};

// Unit options for modals
const LENGTH_UNIT_OPTIONS = [
  { label: 'Meters (m)', value: LENGTH_UNITS.METERS },
  { label: 'Feet (ft)', value: LENGTH_UNITS.FEET },
];

const TEMPERATURE_UNIT_OPTIONS = [
  { label: 'Celsius (°C)', value: TEMPERATURE_UNITS.CELSIUS },
  { label: 'Fahrenheit (°F)', value: TEMPERATURE_UNITS.FAHRENHEIT },
];

export default function ConverterForm() {
  const [conversionType, setConversionType] = useState(CONVERSION_TYPES.LENGTH);
  const [inputValue, setInputValue] = useState('');
  const [fromUnit, setFromUnit] = useState(LENGTH_UNITS.METERS);
  const [toUnit, setToUnit] = useState(LENGTH_UNITS.FEET);
  const [convertedValue, setConvertedValue] = useState('');

  // Modal states
  const [fromUnitModalVisible, setFromUnitModalVisible] = useState(false);
  const [toUnitModalVisible, setToUnitModalVisible] = useState(false);

  // Conversion functions
  const convertLength = (value, from, to) => {
    if (from === to) return value;
    
    // Convert to meters first
    let meters;
    if (from === LENGTH_UNITS.METERS) {
      meters = value;
    } else if (from === LENGTH_UNITS.FEET) {
      meters = value * 0.3048;
    }
    
    // Convert from meters to target unit
    if (to === LENGTH_UNITS.METERS) {
      return meters;
    } else if (to === LENGTH_UNITS.FEET) {
      return meters / 0.3048;
    }
    
    return value;
  };

  const convertTemperature = (value, from, to) => {
    if (from === to) return value;
    
    // Convert to Celsius first
    let celsius;
    if (from === TEMPERATURE_UNITS.CELSIUS) {
      celsius = value;
    } else if (from === TEMPERATURE_UNITS.FAHRENHEIT) {
      celsius = (value - 32) * (5 / 9);
    }
    
    // Convert from Celsius to target unit
    if (to === TEMPERATURE_UNITS.CELSIUS) {
      return celsius;
    } else if (to === TEMPERATURE_UNITS.FAHRENHEIT) {
      return (celsius * 9 / 5) + 32;
    }
    
    return value;
  };

  // Validate input - only numbers and decimal point
  const validateInput = (text) => {
    // Allow empty string, numbers, and one decimal point
    const regex = /^-?\d*\.?\d*$/;
    if (text === '' || regex.test(text)) {
      return true;
    }
    return false;
  };

  // Handle input change
  const handleInputChange = (text) => {
    if (validateInput(text)) {
      setInputValue(text);
      performConversion(text);
    }
  };

  // Perform conversion
  const performConversion = (value) => {
    if (value === '' || value === '-') {
      setConvertedValue('');
      return;
    }

    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
      setConvertedValue('');
      return;
    }

    let result;
    if (conversionType === CONVERSION_TYPES.LENGTH) {
      result = convertLength(numValue, fromUnit, toUnit);
    } else {
      result = convertTemperature(numValue, fromUnit, toUnit);
    }

    // Round to 2 decimal places
    setConvertedValue(result.toFixed(2));
  };

  // Handle conversion type change
  const handleConversionTypeChange = (type) => {
    setConversionType(type);
    setInputValue('');
    setConvertedValue('');
    
    if (type === CONVERSION_TYPES.LENGTH) {
      setFromUnit(LENGTH_UNITS.METERS);
      setToUnit(LENGTH_UNITS.FEET);
    } else {
      setFromUnit(TEMPERATURE_UNITS.CELSIUS);
      setToUnit(TEMPERATURE_UNITS.FAHRENHEIT);
    }
  };

  // Handle unit change
  const handleFromUnitChange = (unit) => {
    setFromUnit(unit);
    if (inputValue) {
      performConversion(inputValue);
    }
  };

  const handleToUnitChange = (unit) => {
    setToUnit(unit);
    if (inputValue) {
      performConversion(inputValue);
    }
  };

  // Swap units
  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
    if (inputValue) {
      performConversion(inputValue);
    }
  };

  // Get unit labels
  const getUnitLabel = (unit) => {
    if (conversionType === CONVERSION_TYPES.LENGTH) {
      return unit === LENGTH_UNITS.METERS ? 'Meters (m)' : 'Feet (ft)';
    } else {
      return unit === TEMPERATURE_UNITS.CELSIUS ? 'Celsius (°C)' : 'Fahrenheit (°F)';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Conversion Type Selector */}
      <View style={styles.section}>
        <Text style={styles.label}>Conversion Type</Text>
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[
              styles.typeButton,
              conversionType === CONVERSION_TYPES.LENGTH && styles.typeButtonActive,
            ]}
            onPress={() => handleConversionTypeChange(CONVERSION_TYPES.LENGTH)}
          >
            <Text
              style={[
                styles.typeButtonText,
                conversionType === CONVERSION_TYPES.LENGTH && styles.typeButtonTextActive,
              ]}
            >
              Length
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.typeButton,
              conversionType === CONVERSION_TYPES.TEMPERATURE && styles.typeButtonActive,
            ]}
            onPress={() => handleConversionTypeChange(CONVERSION_TYPES.TEMPERATURE)}
          >
            <Text
              style={[
                styles.typeButtonText,
                conversionType === CONVERSION_TYPES.TEMPERATURE && styles.typeButtonTextActive,
              ]}
            >
              Temperature
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Input Section */}
      <View style={styles.section}>
        <Text style={styles.label}>From</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={inputValue}
            onChangeText={handleInputChange}
            placeholder="Enter value"
            keyboardType="numeric"
            placeholderTextColor="#999"
          />
          <TouchableOpacity
            style={styles.unitSelector}
            onPress={() => setFromUnitModalVisible(true)}
          >
            <Text style={styles.unitSelectorText}>
              {getUnitLabel(fromUnit)}
            </Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Swap Button */}
      <View style={styles.swapContainer}>
        <TouchableOpacity style={styles.swapButton} onPress={swapUnits}>
          <Text style={styles.swapButtonText}>⇅ Swap</Text>
        </TouchableOpacity>
      </View>

      {/* Output Section */}
      <View style={styles.section}>
        <Text style={styles.label}>To</Text>
        <View style={styles.outputContainer}>
          <Text style={styles.outputValue}>
            {convertedValue || '0.00'}
          </Text>
          <TouchableOpacity
            style={styles.unitSelector}
            onPress={() => setToUnitModalVisible(true)}
          >
            <Text style={styles.unitSelectorText}>
              {getUnitLabel(toUnit)}
            </Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Info Section */}
      <View style={styles.infoSection}>
        <Text style={styles.infoText}>
          💡 Enter a value and see the conversion update in real-time!
        </Text>
      </View>

      {/* Unit Selector Modals */}
      <UnitSelectorModal
        visible={fromUnitModalVisible}
        onClose={() => setFromUnitModalVisible(false)}
        units={conversionType === CONVERSION_TYPES.LENGTH ? LENGTH_UNIT_OPTIONS : TEMPERATURE_UNIT_OPTIONS}
        selectedUnit={fromUnit}
        onSelectUnit={handleFromUnitChange}
        title="Select From Unit"
      />

      <UnitSelectorModal
        visible={toUnitModalVisible}
        onClose={() => setToUnitModalVisible(false)}
        units={conversionType === CONVERSION_TYPES.LENGTH ? LENGTH_UNIT_OPTIONS : TEMPERATURE_UNIT_OPTIONS}
        selectedUnit={toUnit}
        onSelectUnit={handleToUnitChange}
        title="Select To Unit"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
  },
  typeButton: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  typeButtonTextActive: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  unitSelector: {
    flex: 1,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  unitSelectorText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  dropdownArrow: {
    fontSize: 14,
    color: '#666',
  },
  swapContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  swapButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#2196F3',
    borderRadius: 20,
  },
  swapButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  outputContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  outputValue: {
    flex: 1,
    height: 50,
    backgroundColor: '#E3F2FD',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 18,
    textAlignVertical: 'center',
    lineHeight: 50,
    fontWeight: '600',
    color: '#1976D2',
    borderWidth: 1,
    borderColor: '#BBDEFB',
  },
  infoSection: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#FFF3E0',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  infoText: {
    fontSize: 14,
    color: '#E65100',
    lineHeight: 20,
  },
});


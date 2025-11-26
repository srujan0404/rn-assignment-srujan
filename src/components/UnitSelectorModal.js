import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const UnitSelectorModal = ({
  visible,
  onClose,
  units,
  selectedUnit,
  onSelectUnit,
  title,
}) => {
  const renderUnitItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.unitItem,
        selectedUnit === item.value && styles.selectedUnitItem,
      ]}
      onPress={() => {
        onSelectUnit(item.value);
        onClose();
      }}
    >
      <Text
        style={[
          styles.unitText,
          selectedUnit === item.value && styles.selectedUnitText,
        ]}
      >
        {item.label}
      </Text>
      {selectedUnit === item.value && (
        <Text style={styles.checkmark}>✓</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.placeholder} />
        </View>

        <FlatList
          data={units}
          keyExtractor={(item) => item.value}
          renderItem={renderUnitItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '600',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  placeholder: {
    width: 40,
  },
  list: {
    padding: 20,
  },
  unitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectedUnitItem: {
    backgroundColor: '#E3F2FD',
    borderColor: '#2196F3',
  },
  unitText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  selectedUnitText: {
    color: '#1976D2',
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 18,
    color: '#2196F3',
    fontWeight: 'bold',
  },
});

export default UnitSelectorModal;

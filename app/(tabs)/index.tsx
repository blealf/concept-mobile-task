import { ThemedText } from '@/components/themed-text';
import useFetch from '@/hooks/useFetch';
import { TodoType, useTodo } from '@/store';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const URL = `https://jsonplaceholder.typicode.com/todos`
type FilterType = 'completed'

export default function HomeScreen() {

  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<FilterType[]>([])
  const todos = useTodo((state) => state.todos)
  const setTodos = useTodo((state) => state.setTodos)
  const updateStatus = useTodo((state) => state.updateStatus)

  const { loading, data: urlData, error } = useFetch(URL)

  useEffect(() => {
    if(urlData?.length) {
      setTodos(urlData)
    }
  }, [urlData])

  const handleSetStatus = (item: TodoType) => {
    updateStatus(item.id, !item.completed)
  }

  const handleSetFilter = (val: FilterType) => {
    if(!filters.includes(val)) {
      setFilters((prev) => [...prev, val])
    } else {
      setFilters((prev) => prev.filter((item) => item !== val))
    }
  }

  const getFilteredTodos = useMemo(() => {
    return todos?.filter(
      (item: TodoType) => filters.every(
        (filter) => item[filter] === true) && item.title.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [filters, todos, searchQuery]) 

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.mainContainer}>
        <ThemedText style={styles.title}>TASK FEED</ThemedText>

        <ThemedText style={styles.subTitle}>Tasks</ThemedText>
        <TextInput
          placeholder="Search..." 
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        {loading && <ActivityIndicator size="large" />}
        {error && <ThemedText>Some error occurred - {error}</ThemedText>}

        {todos?.length && <View style={styles.filterContainer}>
          <ThemedText style={{ fontWeight: 'bold' }}>Filters: </ThemedText>
          <TouchableOpacity
          style={[styles.filterItem]}
            onPress={() => handleSetFilter('completed')}
          >
            <ThemedText style={{ backgroundColor: filters.includes('completed') ? 'oklch(70.4% 0.14 182.503)' : ''  }}
              >Completed</ThemedText>
          </TouchableOpacity>
        </View>}

        <FlatList
          data={getFilteredTodos}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => handleSetStatus(item)}
              activeOpacity={0.7}
              key={item.id}
            >
              {item.completed && (
                <ThemedText style={styles.icon}>✅ </ThemedText>
              )}
              <Text style={styles.ThemedText}>
                {item.title}
              </Text>
            </TouchableOpacity>
          )}
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    width: '100%'
  },
  title: {
    fontSize: 30,
    textAlign: 'center',
    marginBottom: 10,
  },
  subTitle: {
    marginTop: 10,
    fontWeight: 'bold',
  },
  searchInput: {
    marginBottom: 8,
    borderColor: '#e5e7eb',
    borderWidth: 1,
    borderRadius: 6,
    width: 300,
    color: '#eee'
  },
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginVertical: 8
  },
  filterItem: {
    fontSize: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 12
  },
  row: {
    gap: 12,
    marginBottom: 12,
    width: 320,
    flex: 1
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  icon: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
  ThemedText: {
    textTransform: 'capitalize',
    flexShrink: 1,
  },
});

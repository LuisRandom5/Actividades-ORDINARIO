import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const colors = {
  primary: '#1a237e', // Indigo
  primaryDark: '#000051',
  accent: '#ffab40', // Amber
  white: '#ffffff',
  lightGray: '#f5f5f5',
  darkText: '#333333',
  lightText: '#757575',
};

export const DRAWER_WIDTH = width * 0.75;

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.darkText,
  },
  subtitle: {
    fontSize: 16,
    color: colors.lightText,
    marginTop: 8,
  },
  // Drawer Styles
  drawerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: colors.white,
    elevation: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  drawerHeader: {
    backgroundColor: colors.primary,
    padding: 20,
    paddingTop: 50, // For status bar
    alignItems: 'center',
  },
  drawerHeaderText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  menuItemText: {
    marginLeft: 15,
    fontSize: 16,
    color: colors.darkText,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  // Header button
  headerButton: {
    position: 'absolute',
    top: 40,
    left: 15,
    zIndex: 1,
    padding: 10,
  },
});

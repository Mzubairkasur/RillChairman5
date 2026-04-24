import { StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { RFValue } from 'react-native-responsive-fontsize';
import colors from './Colors';

const styles = StyleSheet.create({
  BoldText: {
    fontWeight: '800',
    fontSize: RFValue(22),
    color: colors.white,
  },
  NewsBoldText: {
    fontWeight: '800',
    fontSize: RFValue(24),
    color: colors.black,
  },
  SimpleText: {
    fontWeight: '700',
    fontSize: RFValue(15),
    color: colors.white,
    // paddingVertical: 14,
  },
  DrawerSimpleText: {
    fontWeight: '700',
    fontSize: RFValue(15),
    color: colors.white,
  },
  inputWithIcon: {
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 10,
    paddingLeft: 5,
    fontSize: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  InputStyle: {
    backgroundColor: 'transparent',
    borderRadius: 10,
    paddingLeft: 10,
    fontSize: 14,

    color: 'white',
  },
  MessageStyle: {
    backgroundColor: 'transparent',
    borderRadius: 10,
    paddingVertical: 2,
    paddingLeft: 10,
    fontSize: 14,
    marginBottom: 2,
    color: 'white',
    borderColor: 'white',
    width: '100%',
    backgroundColor: 'white',
    shadowColor: '#DE79F6',
    shadowOpacity: 0.26,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 2,

    color: 'black',
    flexDirection: 'row',
  },
  LoginBtn: {
    width: '100%',
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    marginTop: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtn: {
    width: '100%',

    paddingHorizontal: 20,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  Body: {
    // flex: 8,
    height: hp('92%'),
    paddingVertical: 25,
    alignItems: 'center',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    marginTop: -10,
    zIndex: 100,
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },
  chatBody: {
    // flex: 8,
    height: hp('90%'),
    paddingVertical: 15,
    alignItems: 'center',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    marginTop: -14,
    zIndex: 100,
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },
  drawerBody: {
    // flex: 8,
    height: hp('90%'),
    paddingVertical: 25,
    borderTopRightRadius: 18,
    zIndex: 100,
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },
  DashboardHeader: {
    // flex: 1,
    paddingHorizontal: 20,
    height: hp(25)
  },
  Header: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: hp(10)
  },
  MainCard: {
    width: '100%',
    flexDirection: 'row',
    borderRadius: 15,
    marginBottom: 20,
    paddingVertical: 10,
  },
  DrawerMainCard: {
    width: '100%',
    flexDirection: 'row',
    borderRadius: 8,
    marginBottom: 5,
    paddingVertical: 15,
  },
  column: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexRowCard: {
    borderBottomWidth: 3,
    width: '100%',
    flexDirection: 'row',
    paddingVertical: 5,
    borderBottomColor: 'white',
    paddingHorizontal: 10,
  },
  NewsflexRowCard: {
    borderBottomWidth: 3,
    width: '100%',
    flexDirection: 'row',
    paddingVertical: 5,

    borderBottomColor: 'white',
    paddingHorizontal: 10,
  },
  FeeflexRowCard: {
    borderBottomWidth: 3,
    width: '100%',
    flexDirection: 'row',
    paddingVertical: 5,
    justifyContent: 'space-between',
    borderBottomColor: 'white',
    paddingHorizontal: 10,
  },
  leftColumn: {
    flex: 0.7,
    justifyContent: 'center',
  },
  rightColumn: {
    flex: 1.5,
    // justifyContent:'center'
  },
});
export default styles;

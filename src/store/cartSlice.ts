import {createSlice} from "@reduxjs/toolkit"

const fetchFromLocalStorage = () => {
    let cart = localStorage.getItem('cart');
    if(cart){
        return JSON.parse(cart);
    } else {
        return [];
    }
}

const storeInLocalStorage = (data: any) => {
    localStorage.setItem('cart', JSON.stringify(data))
}


type CartItem = {
  id: number;
  title: string;
  stock: number;
  price: number;
  discountedPrice: number;
  quantity: number;
  totalPrice: number;
};
type CartState = {
    carts: CartItem[],
    itemsCount: number;
    totalAmount:number;
    isCartMessageOn: boolean
}
const initialState: CartState = {
    carts: fetchFromLocalStorage(),
    itemsCount: 0,
    totalAmount: 0,
    isCartMessageOn: false
}
const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const isItemInCart = state.carts.find(item => item.id === action.payload.id)
            if(isItemInCart) {
                const tempCart = state.carts.map(item => {
                    if(item.id === action.payload.id){
                        let tempqty = item.quantity + action.payload.quantity
                        let tempTotalPrice = tempqty * item.price
                        return {
                            ...item, quantity: tempqty,
                            totalPrice: tempTotalPrice
                        }
                    }else{
                            return item;
                        }
                })

                state.carts = tempCart;
                storeInLocalStorage(state.carts)
            }else {
                state.carts.push(action.payload);
                storeInLocalStorage(state.carts)
            }
        },
        removeFromCart: (state, action) => {
            const tempCart = state.carts.filter(item => item.id !== action.payload)
            state.carts = tempCart;
            storeInLocalStorage(state.carts)
        },

        clearCart: (state) => {
            state.carts = [];
            storeInLocalStorage(state.carts)
        },
        getCartTotal : (state) => {
            state.totalAmount = state.carts.reduce((cartTotal, cartItem) => {
                return cartTotal += cartItem.totalPrice
            },0)

            state.itemsCount = state.carts.length;
        },
        setCartMessageOn: (state) => {
            state.isCartMessageOn= true
        },
        toggleCartQty: (state, action) => {
            const tempCart = state.carts.map(item => {
                if(item.id === action.payload.id){
                    let tempQty = item.quantity
                    let tempTotalPrice = item.totalPrice

                    if(action.payload.type === "INC"){
                        tempQty++;
                        if(tempQty === item.stock) tempQty = item.stock;
                        tempTotalPrice = tempQty * item.discountedPrice;
                    }

                    if(action.payload.type === "DEC"){
                        tempQty --;
                        if(tempQty <1 ) tempQty = 1;
                        tempTotalPrice = tempQty *item.discountedPrice
                    }

                    return {...item, quantity: tempQty, totalPrice: tempTotalPrice}
                }else {
                    return item;
                }
            })

            state.carts = tempCart
            storeInLocalStorage(state.carts)
        },
        setCartMessageOff: (state) => {
            state.isCartMessageOn= false
        }
    }
})


export const {addToCart, setCartMessageOff, setCartMessageOn, getCartTotal,removeFromCart, clearCart, toggleCartQty, } = cartSlice.actions
export const getAllCarts = (state: any) => state.cart.carts
export const getCartItemsCount = (state: any) => state.cart.itemsCount
export const getCartMessageStatus = (state: any) => state.cart.isCartMessageOn;
export default cartSlice.reducer;
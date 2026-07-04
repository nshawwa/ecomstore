"use client";

import { CartItems, useCartStore } from "@/features/carts";
import { useToast } from "@/components/ui/use-toast";
import { AuthUser, Session } from "@supabase/supabase-js";
import { nanoid } from "nanoid";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import supabase from "../lib/supabase/client";
import useWishlistStore from "@/features/wishlists/useWishlistStore";

type SupabaseAuthContextType = {
  user: AuthUser | null;
  session: Session | null;
  loading: boolean;
};

const SupabaseAuthContext = createContext<SupabaseAuthContextType>({
  user: null,
  session: null,
  loading: true,
});

export const useAuth = () => {
  const client = useContext(SupabaseAuthContext);
  return client;
};

interface SupabaseAuthProviderProps {
  children: React.ReactNode;
}

export const SupabaseAuthProvider: React.FC<SupabaseAuthProviderProps> = ({
  children,
}) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const initialSessionDone = useRef(false);
  const wasSignedIn = useRef(false);
  const removeAllCartStorage = useCartStore((s) => s.removeAllProducts);
  const setWishlist = useWishlistStore((s) => s.setWishlist);
  const { toast } = useToast();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);

      switch (_event) {
        case "INITIAL_SESSION":
          initialSessionDone.current = true;
          supabase.auth.getUser().then(({ data }) => {
            setUser(data.user);
            setLoading(false);
          });
          break;
        case "PASSWORD_RECOVERY":
          supabase.auth.signOut();
          setUser(null);
          break;

        case "SIGNED_IN":
          if (wasSignedIn.current) break;
          wasSignedIn.current = true;

          supabase.auth.getUser().then(({ data }) => {
            setUser(data.user);

            const { cart } = JSON.parse(localStorage.getItem("cart")) as {
              cart: CartItems;
            };

            const storageCarts = Object.entries(cart).map(
              ([productId, productValue]) => ({
                product_id: productId,
                quantity: productValue.quantity,
                user_id: data.user.id,
              }),
            );

            supabase.from("carts").insert(storageCarts);
          });

          supabase
            .from("wishlist")
            .select()
            .eq("user_id", session.user.id)
            .then((data) => {
              const wishlistItems = {};
              data?.data?.forEach((item) => {
                wishlistItems[item.product_id] = {
                  createdAt: item.created_at,
                  updatedAt: item.create_at,
                };
              });
              setWishlist(wishlistItems);
            });

          if (initialSessionDone.current) {
            toast({ title: "Welcome Back." });
          }
          break;
        case "SIGNED_OUT":
          wasSignedIn.current = false;
          setUser(null);
          removeAllCartStorage();
          break;

        case "TOKEN_REFRESHED":
          supabase.auth.getUser().then(({ data }) => {
            setUser(data.user);
          });
          break;
        case "USER_UPDATED":
          supabase.auth.getUser().then(({ data }) => {
            setUser(data.user);
          });
          break;
        case "MFA_CHALLENGE_VERIFIED":
          supabase.auth.getUser().then(({ data }) => {
            setUser(data.user);
          });
          break;
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <SupabaseAuthContext.Provider value={{ user, session, loading }}>
      {children}
    </SupabaseAuthContext.Provider>
  );
};
